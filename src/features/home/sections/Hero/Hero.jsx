
import { Link } from "react-router";
import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            Welcome to SoulScripts
          </p>

          <h1 className="hero__title">
            Discover. Reflect.
            <br />
            Transform.
          </h1>

          <p className="hero__description">
            Books, wisdom and reflections for a more
            conscious and meaningful life.
          </p>

          <div className="hero__actions">
            <Link to="/books" className="hero__button hero__button--primary">
              Explore Books <span aria-hidden="true">→</span>
            </Link>

            <Link to="/about" className="hero__button hero__button--secondary">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
