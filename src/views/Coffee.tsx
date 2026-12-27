// Eigenes Symbol statt Bild vom Buy-Me-a-Coffee-Server: funktioniert offline, kein Aufruf bei Dritten.
export const Coffee = () => (
  <a className="coffee" href="https://buymeacoffee.com/lukas.wieser" target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8 3v3M11 2v4M14 3v3" /></svg>
    Buy me a coffee
  </a>
)
