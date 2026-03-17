import { Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">AIKA</div>
            <p className="footer-desc">
              Timeless elegance meets contemporary design. Curated fashion
              crafted with passion, precision, and purpose.
            </p>
          </div>
          <div>
            <h4 className="footer-heading">Navigate</h4>
            <ul className="footer-links">
              <li><a href="#collections">Collections</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#inquiries">Inquiries</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li><a href="mailto:hello@aikafashion.com">hello@aikafashion.com</a></li>
              <li><a href="tel:+910000000000">+91 00000 00000</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Aika. All rights reserved.</span>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="mailto:hello@aikafashion.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
