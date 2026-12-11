import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <a href="#home" className="logo">
          ATYPICAL <span>LIGHTS.</span>
        </a>

        <a
          href="#home"
          className="back-to-top"
          aria-label="Back to top"
        >
          BACK TO TOP <ArrowUp size={16} />
        </a>
      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Atypical Lights.
          All rights reserved.
        </p>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="instagram-link"
        >
          INSTAGRAM
        </a>

      </div>

    </footer>
  );
}