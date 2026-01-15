import "../styles/resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="resume-inner">
        <h2>Resume</h2>
        <p className="resume-lead">
          Download my resume for more details about my experience and skills.
        </p>

        <div className="resume-actions">
          <a
            className="resume-btn"
            href="/Daiki_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download PDF
          </a>

          <a className="resume-btn secondary" href="#contact">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
