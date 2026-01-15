import "../styles/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <h2 className="footer-title">Contact</h2>
        <p className="footer-lead">
          Feel free to reach out. I’m always open to new opportunities.
        </p>

        <div className="footer-links">
          <a href="mailto:your.email@example.com">Email</a>
          <a
            href="https://github.com/yourname"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yourname/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {year} Daiki</span>
          <span className="footer-dot">•</span>
          <span>Built with React + Vite</span>
        </div>
      </div>
    </footer>
  );
}
