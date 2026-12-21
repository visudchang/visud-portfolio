const posterUrl = "/Visud%20Chang%20AGU%20Poster.pdf";

export default function JupiterVelocityFields() {
  return (
    <article className="paper">
      <h1>
        Jupiter Velocity Fields
      </h1>

      <p>
        This poster presents the work I did under Dr. Michael Wong at UC
        Berkeley's Space Sciences Laboratory on Jupiter's atmospheric dynamics.
        I presented this poster at the American Geophysics Union 2026 Annual
        Conference.
      </p>

      <img
        src="/jupiter-agu-poster.png"
        alt="AGU research poster comparing wind speeds and circulation in Jupiter’s Oval BA vortex using Hubble and James Webb observations"
        width="3168"
        height="2592"
        className="media-frame h-auto"
      />

      <div className="flex justify-center">
        <a href={posterUrl} download>
          Download Poster (PDF)
        </a>
      </div>
    </article>
  );
}
