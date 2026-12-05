
import { NavLink } from "react-router";
import "./Footer.scss";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Books", path: "/books" },
  { label: "Articles", path: "/articles" },
  { label: "Contact", path: "/contact" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">

          {/* Brand Information */}
          <div className="footer__brand">
            <NavLink to="/" className="footer__logo">
              SoulScripts
            </NavLink>

            <p className="footer__tagline">
              Life Transformation Through Words
            </p>

            <p className="footer__description">
              Books, reflections and wisdom for a more
              conscious life.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer__links">
            <h3>Quick Links</h3>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <NavLink key={link.path} to={link.path}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div className="footer__contact">
            <h3>Connect</h3>
            <p>Have a question or want to connect?</p>
            <NavLink to="/contact">
              Get in Touch
            </NavLink>
          </div>

        </div>

        {/* Copyright */}
        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} SoulScripts.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;