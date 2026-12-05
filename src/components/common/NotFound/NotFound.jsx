
import { Link } from "react-router";

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="container">
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you are looking for
          doesn't exist or may have been moved.
        </p>

        <Link to="/" className="not-found__link">
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;