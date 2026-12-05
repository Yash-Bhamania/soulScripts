
import { Link } from "react-router";
import "./ReflectionBanner.scss";

const ReflectionBanner = () => {
  return (
    <section className="reflection-banner">
      <div className="container">
        <div className="reflection-banner__content">
          <p className="reflection-banner__eyebrow">
            A JOURNEY THROUGH WORDS
          </p>

          <h2 className="reflection-banner__title">
            Words That Inspire Change
          </h2>

          <p className="reflection-banner__description">
            Explore reflections on life, relationships
            and personal growth.
          </p>

          <Link
            to="/articles"
            className="reflection-banner__button"
          >
            Explore Articles <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ReflectionBanner;
