export default function MAESTRO() {
  return (
    <article className="paper">
      <h1>
        MAESTRO: Mars Airfield Evaluation and Survey Tool for Rotorcraft Operations
      </h1>
      <p>
        These slides showcase my work on MAESTRO, a mission planning tool I developed during my internship at NASA Ames for future Mars rotorcraft missions. Built using Python, Dash, and Plotly, MAESTRO analyzes HiRISE topographic data to identify safe landing zones, evaluate terrain constraints, and generate viable traversal routes. The tool supports intelligent path planning by visualizing slope, elevation, and landing zone distribution across diverse Martian terrains. This work was presented to leadership at NASA Ames and is part of ongoing efforts to enable more capable, autonomous rotorcraft exploration of the Martian surface.
      </p>

      <div className="w-full">
        <iframe
          src="/MAESTRO Presentation.pdf"
          title="MAESTRO Presentation"
          className="w-full h-[600px]"
        />
      </div>

      <div className="flex justify-center">
        <a
          href="/MAESTRO Presentation.pdf"
          download

        >
          Download Slides (PDF)
        </a>
      </div>

      <div className="pt-8 space-y-2 text-center">
        <h3 className="text-xl text-blue-300 font-semibold">
          Research Poster Presented at NASA Ames
        </h3>
        <img
          src="/final poster.jpg"
          alt="Poster summary of MAESTRO"
          className="w-full max-w-6xl mx-auto"
        />
      </div>

      <div className="text-center pt-6">
        <p>
          The source code can be accessed{" "}
          <a
            href="https://github.com/visudchang/MAESTRO"
            target="_blank"
            rel="noopener noreferrer"

          >
            here
          </a>.
        </p>
      </div>
    </article>
  );
}
