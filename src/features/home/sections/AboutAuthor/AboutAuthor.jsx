
import { Link } from "react-router";
import "./AboutAuthor.scss";

const AboutAuthor = () => {
  return (
    <section className="about-author">
      <div className="container">
        <div className="about-author__content">
          <div className="about-author__text">
            <h2 className="about-author__title">
              About the Author
            </h2>

            <p className="about-author__description">
              A seeker, a writer, and a lifelong learner —
              exploring the depths of life, spirituality
              and self-transformation.
            </p>

            <Link to="/about" className="about-author__link">
              Know More <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAuthor;
