
import { useState } from "react";
import { NavLink } from "react-router";
import "./Header.scss";

const navItems = [
  { label: "Home", path: "/", end: true },
  { label: "About", path: "/about" },
  { label: "Books", path: "/books" },
  { label: "Articles", path: "/articles" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">

          {/* Brand Logo */}
          <NavLink
            to="/"
            className="header__logo"
            onClick={closeMenu}
          >
            SoulScripts
          </NavLink>

          {/* Navigation */}
          <nav
            id="primary-navigation"
            className={`header__nav ${
              isMenuOpen ? "header__nav--open" : ""
            }`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? "header__link header__link--active"
                    : "header__link"
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Mobile Explore Books CTA */}
            <NavLink
              to="/books"
              className="header__action header__action--mobile"
              onClick={closeMenu}
            >
              Explore Books
            </NavLink>
          </nav>

          {/* Desktop Explore Books CTA */}
          <NavLink
            to="/books"
            className="header__action header__action--desktop"
          >
            Explore Books
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`header__menu-toggle ${
              isMenuOpen ? "header__menu-toggle--open" : ""
            }`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;