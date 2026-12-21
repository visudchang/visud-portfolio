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

      <div className="w-full">
        <iframe
          src={posterUrl}
          title="Jupiter Velocity Fields Research Poster"
          className="w-full h-[600px]"
        />
      </div>

      <div className="flex justify-center">
        <a
          href={posterUrl}
          download

        >
          Download Poster (PDF)
        </a>
      </div>
    </article>
  );
}
