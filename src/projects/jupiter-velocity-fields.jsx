const posterUrl = "/Visud%20Chang%20AGU%20Poster.pdf";

export default function JupiterVelocityFields() {
  return (
    <div className="bg-zinc-900 text-white p-6 shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-blue-300">
        Jupiter Velocity Fields
      </h2>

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
          className="w-full h-[600px] rounded-md border border-zinc-700"
        />
      </div>

      <div className="flex justify-center">
        <a
          href={posterUrl}
          download
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition"
        >
          Download Poster (PDF)
        </a>
      </div>
    </div>
  );
}
