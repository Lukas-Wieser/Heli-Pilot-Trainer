/**
 * Kinematik eines halbstarren Zweiblatt-Rotorkopfs mit zentralem Schlaggelenk (Wippe).
 * Achsen: x rechts, y oben, z hinten (Bug zeigt nach -z). Ursprung: Schlaggelenk.
 * Azimut psi zählt ab hinten in Drehrichtung.
 */
import { Vector3 } from 'three'

/** 1: von oben gesehen gegen den Uhrzeigersinn, -1: im Uhrzeigersinn. */
export type Dir = 1 | -1
/** collective 0..1, right und forward zusammen höchstens Betrag 1. */
export interface Controls { collective: number; right: number; forward: number }

export const RAD = Math.PI / 180
export const HORN = 0.9          // Hebelarm des Blattverstellhebels = Radius der Pitch-Link-Anschlüsse
export const LINK = 1.75         // Länge der Pitch Links
export const PRECONE = 2.5 * RAD // fester Konuswinkel der Nabe
export const COLLECTIVE = [2 * RAD, 15 * RAD]
export const CYCLIC = 8 * RAD
export const UP = new Vector3(0, 1, 0)

export const span = (psi: number, dir: Dir) => new Vector3(dir * Math.sin(psi), 0, Math.cos(psi))
/** Richtung, in die sich das Blatt bewegt (90° voraus). */
export const ahead = (psi: number, dir: Dir) => span(psi + Math.PI / 2, dir)

export interface Swash { center: Vector3; normal: Vector3 }

export function swashplate(c: Controls): Swash {
  const theta0 = COLLECTIVE[0] + c.collective * (COLLECTIVE[1] - COLLECTIVE[0])
  const size = Math.hypot(c.right, c.forward)
  const tilt = Math.min(size, 1) * CYCLIC
  const k = size ? Math.sin(tilt) / size : 0
  return {
    center: new Vector3(0, HORN * Math.sin(theta0) - LINK, 0),
    normal: new Vector3(c.right * k, Math.cos(tilt), -c.forward * k),
  }
}

/** Punkt auf der Scheibe mit Normale n über der waagrechten Richtung h, Abstand r, Versatz y längs der Normalen. */
export function onPlate({ center, normal: n }: Swash, h: Vector3, r: number, y = 0) {
  return h.clone().addScaledVector(UP, -h.dot(n) / n.y).normalize().multiplyScalar(r).add(center).addScaledVector(n, y)
}

/** Zweigliedrige Schere: a festes Scharnier, b Kugelgelenk an der Scheibe (Radius plate, Höhe y längs der Normalen), len Länge je Arm. */
export interface Scissor { radius: number; height: number; plate: number; y: number; len: number }
/** Verdrehsicherung: vom Getriebegehäuse zur stehenden Scheibe. */
export const HOLDER: Scissor = { radius: 0.5, height: -3.3, plate: 0.92, y: -0.17, len: 1 }
/** Mitnehmer: vom Bund am Mast zur drehenden Scheibe. */
export const DRIVER: Scissor = { radius: 0.3, height: -1.08, plate: 0.86, y: 0.005, len: 0.55 }

export function scissor(s: Scissor, swash: Swash, out: Vector3) {
  const a = out.clone().multiplyScalar(s.radius).setY(s.height), b = onPlate(swash, out, s.plate, s.y)
  const d = b.clone().sub(a), l = d.length()
  // Knie nach außen, in der Ebene aus Mastachse und Richtung out: das Scharnier lässt keine Bewegung quer dazu zu
  const knee = out.clone().addScaledVector(d, -out.dot(d) / l / l).normalize()
  return { a, b, elbow: a.clone().addScaledVector(d, 0.5).addScaledVector(knee, Math.sqrt(s.len ** 2 - l * l / 4)) }
}

/** Winkel, um den ein Blatt über der Ebene senkrecht zum Mast steht, wenn die Rotorebene die Normale n hat. */
export const flapAngle = (n: Vector3, r: Vector3) => Math.atan2(-r.dot(n), n.y)

/** Die Verstellachsen kreuzen sich unter dem Schlaggelenk (tief aufgehängte Nabe). */
export const UNDERSLING = 0.14

/** r nach außen, chord zur Vorderkante, normal zur Oberseite: Achsen des verstellten Blattes, Ursprung at in Nabenmitte. up: Oberseite ohne Verstellung. */
export interface BladePose { at: Vector3; r: Vector3; chord: Vector3; normal: Vector3; up: Vector3; pitch: number; flap: number; linkBottom: Vector3; linkTop: Vector3 }

/** Einstellwinkel aus der Bedingung, dass der Pitch Link starr ist. */
export function blade(psi: number, dir: Dir, swash: Swash, disc: Vector3): BladePose {
  const h = span(psi, dir), t = ahead(psi, dir)
  const flap = flapAngle(disc, h)
  const b = flap + PRECONE
  const at = h.clone().multiplyScalar(Math.sin(flap)).addScaledVector(UP, -Math.cos(flap)).multiplyScalar(UNDERSLING)
  const r = h.clone().multiplyScalar(Math.cos(b)).addScaledVector(UP, Math.sin(b))
  const up = h.clone().multiplyScalar(-Math.sin(b)).addScaledVector(UP, Math.cos(b))
  const linkBottom = onPlate(swash, t, HORN)
  const pose = (p: number) => {
    const chord = t.clone().multiplyScalar(Math.cos(p)).addScaledVector(up, Math.sin(p))
    const normal = up.clone().multiplyScalar(Math.cos(p)).addScaledVector(t, -Math.sin(p))
    // Hebelende in Ruhe auf Höhe des Schlaggelenks
    return { chord, normal, linkTop: at.clone().addScaledVector(chord, HORN).addScaledVector(normal, UNDERSLING) }
  }
  let lo = -20 * RAD, hi = 45 * RAD
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    if (pose(mid).linkTop.distanceTo(linkBottom) < LINK) lo = mid; else hi = mid
  }
  return { at, r, up, ...pose(lo), pitch: lo, flap, linkBottom }
}

/**
 * Schlagbewegung im Schweben, stationär: beim zentralen Schlaggelenk ist die Eigenfrequenz gleich der Drehzahl,
 * das Blatt folgt der Einstellwinkeländerung mit gleicher Amplitude und 90° Verzug.
 * Mit Abstand zwischen Schlaggelenk und Mastachse sind Verzug (phase) und Amplitude (gain) etwas kleiner.
 * Rückgabe: Normale der Rotorebene, berechnet aus der ersten Harmonischen des Einstellwinkels.
 */
export function steadyDisc(pitchAt: (psi: number) => number, dir: Dir, phase = Math.PI / 2, gain = 1): Vector3 {
  const N = 24
  let cos = 0, sin = 0
  for (let i = 0; i < N; i++) {
    const psi = 2 * Math.PI * i / N, p = pitchAt(psi)
    cos += 2 / N * p * Math.cos(psi); sin += 2 / N * p * Math.sin(psi)
  }
  // Einstellwinkel cos*cos(psi)+sin*sin(psi) ergibt Schlagwinkel gain*(cos*cos(psi-phase)+sin*sin(psi-phase))
  const c = Math.cos(phase), d = Math.sin(phase)
  const rear = gain * (cos * c - sin * d), right = gain * dir * (cos * d + sin * c) // Schlagwinkel über hinten und rechts
  return new Vector3(-Math.tan(right), 1, -Math.tan(rear)).normalize()
}
