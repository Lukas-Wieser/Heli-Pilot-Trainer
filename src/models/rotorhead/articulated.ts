/**
 * Kinematik der Rotorköpfe, deren Blätter einzeln schlagen: vollgelenkig (Bolzen) und lagerlos (Biegeträger).
 * Reihenfolge von der Nabe nach außen: Schlagachse, Verstellachse, Schwenkachse. Beim lagerlosen Kopf sind
 * Schlag- und Schwenkachse gedachte Achsen in der Mitte der elastischen Zonen. Achsen wie in kinematics.ts.
 */
import { Vector3 } from 'three'
import { ahead, Controls, Dir, flapAngle, LINK, onPlate, RAD, span, steadyDisc, Swash, UP } from './kinematics'

/** Maße in Szeneneinheiten (100 mm). Das Blatt ist gekürzt gezeichnet, offset und lock gelten für den wahren Rotor. */
export interface Layout {
  blades: number
  /** Schlagachse ab Drehachse, Schwenkachse ab Schlagachse */
  flapR: number; lagS: number
  /** Steuerhorn; sein Ende liegt auf der Schlagachse. Beim lagerlosen Kopf sitzt es außerhalb der Schwenkachse fest am Blatt (Steuertüte). */
  horn: number; hornOnBlade?: boolean
  /** größte Neigung der Taumelscheibe */
  tilt: number
  /** Abstand der Schlagachse als Anteil des Rotorradius, Lock-Zahl */
  offset: number; lock: number
  /** Eigenfrequenz des Schwenkens je Umdrehung; Vergrößerung der Darstellung */
  lagFreq: number; lagZoom: number
}
export const VOLLGELENKIG: Layout = { blades: 3, flapR: 0.5, lagS: 1.4, horn: 0.75, tilt: 6.7 * RAD, offset: 0.05, lock: 8, lagFreq: 0.3, lagZoom: 3 }
/** Gedachtes Schlaggelenk bei 9 % wie beim EC 135 (Bansemir), sonst Beispielwerte. */
export const LAGERLOS: Layout = { blades: 4, flapR: 0.63, lagS: 0.94, horn: 0.75, hornOnBlade: true, tilt: 6.1 * RAD, offset: 0.09, lock: 6.5, lagFreq: 0.65, lagZoom: 2 }

const COLLECTIVE_V = [2 * RAD, 15 * RAD]
/** Stellung aus der Ruhelage: Konuswinkel und Nacheilen wachsen mit dem Collective. */
export const cone = (collective: number) => (1.5 + 3.5 * collective) * RAD
export const trail = (collective: number) => (0.5 + 1.5 * collective) * RAD

/** Achsen: out nach außen, lead zur Vorderkante, top nach oben, jeweils rechtwinklig zueinander. */
export interface Axes { out: Vector3; lead: Vector3; top: Vector3; at: Vector3 }
export interface ArmPose {
  /** hinter der Schlagachse, dazu verstellt, dazu geschwenkt */
  shaft: Axes; sleeve: Axes; blade: Axes
  pitch: number; flap: number; lag: number
  linkBottom: Vector3; linkTop: Vector3
}
export const point = (a: Axes, x: number, y: number, z = 0) => a.at.clone().addScaledVector(a.out, x).addScaledVector(a.lead, y).addScaledVector(a.top, z)

export function rotor(o: Layout) {
  const linkR = Math.hypot(o.flapR, o.horn)
  /** Der Pitch Link läuft dem Blatt um diesen Winkel voraus. */
  const lead = Math.atan2(o.horn, o.flapR)
  // Schlagbewegung im Schweben: B (nu² - 1 + i gamma/8) = gamma/8 * Theta
  const stiff = 1.5 * o.offset / (1 - o.offset), damp = o.lock / 8
  const phase = Math.atan2(damp, stiff), gain = damp / Math.hypot(damp, stiff)
  /** So weit ist die Neigung der Taumelscheibe gegen die der Rotorebene entgegen der Drehrichtung versetzt. */
  const shift = phase - lead

  function swashplate(c: Controls, dir: Dir): Swash {
    const theta0 = COLLECTIVE_V[0] + c.collective * (COLLECTIVE_V[1] - COLLECTIVE_V[0])
    const size = Math.min(1, Math.hypot(c.right, c.forward))
    // Von oben gegen den Uhrzeigersinn drehen ist eine positive Drehung um y; der Versatz liegt entgegen der Drehrichtung
    const to = new Vector3(c.right, 0, -c.forward).normalize().applyAxisAngle(UP, -dir * shift)
    return {
      center: new Vector3(0, o.horn * Math.sin(theta0) - LINK, 0),
      normal: to.multiplyScalar(Math.sin(size * o.tilt)).setY(Math.cos(size * o.tilt)),
    }
  }

  /** disc: Normale, deren Neigung die umlaufende Schlagbewegung beschreibt. */
  function arm(psi: number, dir: Dir, swash: Swash, disc: Vector3, collective: number): ArmPose {
    const h = span(psi, dir), t = ahead(psi, dir)
    const beta0 = cone(collective), flap = beta0 + flapAngle(disc, h)
    const at = h.clone().multiplyScalar(o.flapR)
    const shaft: Axes = { at, lead: t, out: h.clone().multiplyScalar(Math.cos(flap)).addScaledVector(UP, Math.sin(flap)), top: h.clone().multiplyScalar(-Math.sin(flap)).addScaledVector(UP, Math.cos(flap)) }
    // zeta'' + nu² zeta = 2 beta beta': beim Hochschlagen beschleunigt das Blatt und eilt vor
    const lag = -trail(collective) - o.lagZoom * 2 * beta0 * flapAngle(disc, t) / (1 - o.lagFreq ** 2)

    const turned = (p: number): Axes => ({
      at, out: shaft.out,
      lead: t.clone().multiplyScalar(Math.cos(p)).addScaledVector(shaft.top, Math.sin(p)),
      top: shaft.top.clone().multiplyScalar(Math.cos(p)).addScaledVector(t, -Math.sin(p)),
    })
    const swung = (s: Axes): Axes => ({
      at: point(s, o.lagS, 0), top: s.top,
      out: s.out.clone().multiplyScalar(Math.cos(lag)).addScaledVector(s.lead, Math.sin(lag)),
      lead: s.lead.clone().multiplyScalar(Math.cos(lag)).addScaledVector(s.out, -Math.sin(lag)),
    })
    const hornEnd = (s: Axes) => o.hornOnBlade ? point(swung(s), -o.lagS, o.horn) : point(s, 0, o.horn)
    // Einstellwinkel aus der Bedingung, dass der Pitch Link starr ist
    const linkBottom = onPlate(swash, span(psi + lead, dir), linkR)
    let lo = -20 * RAD, hi = 45 * RAD
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2
      if (hornEnd(turned(mid)).distanceTo(linkBottom) < LINK) lo = mid; else hi = mid
    }
    const sleeve = turned(lo)
    return { shaft, sleeve, blade: swung(sleeve), pitch: lo, flap, lag, linkBottom, linkTop: hornEnd(sleeve) }
  }

  const steady = (swash: Swash, disc: Vector3, dir: Dir, collective: number) => steadyDisc(p => arm(p, dir, swash, disc, collective).pitch, dir, phase, gain)
  return { ...o, linkR, lead, phase, shift, swashplate, arm, steady }
}
