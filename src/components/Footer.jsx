import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h3 className="footer-logo">
        Go Business
      </h3>

      <nav
        className="footer-links"
        aria-label="Footer"
      >
        <a href="#">
          About
        </a>

        <a href="#">
          Privacy
        </a>
      </nav>

      <p className="footer-copyright">
        © 2024 Go Business
      </p>

    </footer>
  );
}

export default Footer;