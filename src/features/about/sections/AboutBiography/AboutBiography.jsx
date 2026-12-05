
import { Link } from "react-router";
import "./AboutBiography.scss";

const AboutBiography = () => {
  return (
    <section className="about-biography">
      <div className="container">
        <div className="about-biography__wrapper">
          <div className="about-biography__image">
            <img
              src={`${import.meta.env.BASE_URL}images/author-portrait.png`}
              alt="Portrait of the author"
            />
          </div>

          <div className="about-biography__content">
            <p className="about-biography__eyebrow">
              GET TO KNOW THE AUTHOR
            </p>

            <h2 className="about-biography__title">
              A Journey Beyond Words
            </h2>

            <p className="about-biography__description">
              Every writer has a story beyond the pages they create.
              This is a space to discover the author's life, experiences,
              interests and the thoughts that shape his writing.
            </p>

            <p className="about-biography__description">
              Through books and reflections, SoulScripts aims to
              encourage readers to pause, explore new perspectives
              and reflect on life's deeper meaning.
            </p>

            <Link to="/contact" className="about-biography__link">
              Connect With the Author
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBiography;
