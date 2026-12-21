import DocumentPreview from "../DocumentPreview";

export default function MAESTRO() {
  return (
    <article className="paper">
      <h1 className="maestro-title">
        MAESTRO{" "}
        <span>Mars Airfield Evaluation and Survey Tool for Rotorcraft Operations</span>
      </h1>
      <div className="maestro-intro">
        <p>
          These slides showcase my work on MAESTRO, a mission planning tool I developed during my internship at NASA Ames for future Mars rotorcraft missions. Built using Python, Dash, and Plotly, MAESTRO analyzes HiRISE topographic data to identify safe landing zones, evaluate terrain constraints, and generate viable traversal routes. The tool supports intelligent path planning by visualizing slope, elevation, and landing zone distribution across diverse Martian terrains. This work was presented to leadership at NASA Ames and is part of ongoing efforts to enable more capable, autonomous rotorcraft exploration of the Martian surface.
        </p>
        <img
          src="/ingenuity.webp"
          alt="Ingenuity Mars helicopter"
          width="1000"
          height="562"
        />
      </div>

      <DocumentPreview name="maestro" title="MAESTRO Presentation" count={18}>
        <div className="w-full">
          <iframe
            src="/MAESTRO Presentation.pdf#view=Fit"
            title="MAESTRO Presentation"
            className="maestro-slides"
          />
        </div>
      </DocumentPreview>

      <div className="flex justify-center">
        <a
          href="/MAESTRO Presentation.pdf"
          download

        >
          Download Slides (PDF)
        </a>
      </div>

      <div className="pt-8 space-y-2 text-center">
        <h3 className="font-semibold">
          Research Poster Presented at NASA Ames
        </h3>
        <div className="media-frame overflow-hidden">
          <img
            src="/final poster.jpg"
            alt="Poster summary of MAESTRO"
            width="1650"
            height="1275"
            className="maestro-poster"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <a href="/MAESTRO-Poster.pdf" download>
          Download Poster (PDF)
        </a>
      </div>

      <div className="text-center">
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
