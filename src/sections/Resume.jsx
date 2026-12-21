import DocumentPreview from "../DocumentPreview";

export default function Resume() {
  return (
    <div
      className="scene resume"
      style={{
        backgroundImage: "url('/resumebackground.jpg')",
        backgroundSize: "cover"
      }}
    >
      <div className="resume-layout">
        
        {/* Text on the Left */}
        <div className="copy">
          <h1>Resume</h1>
          <p>
            Here's a preview of my resume.
          </p>
          <a
            href="/Visud Chang Academic Resume.pdf"
            download
          >
            Download It Here
          </a>
        </div>

        {/* Resume PDF on the Right */}
        <DocumentPreview name="resume" title="Academic resume" count={2}>
          <div className="preview media-frame">
            <embed
              src="/Visud Chang Academic Resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
              title="Academic resume"
              type="application/pdf"
              className="w-full h-full"
            />
          </div>
        </DocumentPreview>

      </div>
    </div>
  );
}
