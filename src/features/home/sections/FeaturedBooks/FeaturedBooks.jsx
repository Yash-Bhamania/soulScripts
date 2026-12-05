
import { Link } from "react-router";
import "./FeaturedBooks.scss";

const books = [
  {
    id: 1,
    title: "The Inner Journey",
    description: "A path to self-discovery and inner peace.",
    image: `${import.meta.env.BASE_URL}images/Books/Book1.png`,
  },
  {
    id: 2,
    title: "Reform Yourself 2.0",
    description: "A practical guide to self-growth and change.",
    image: `${import.meta.env.BASE_URL}images/Books/Book2.png`,
  },
  {
    id: 3,
    title: "Living in Harmony",
    description: "Balancing life, mind and relationships.",
    image: `${import.meta.env.BASE_URL}images/Books/Book3.png`,
  },
];

const FeaturedBooks = () => {
  return (
    <section className="featured-books">
      <div className="container">
        <div className="featured-books__heading">
          <h2 className="featured-books__title">
            Featured Books
          </h2>

          <p className="featured-books__subtitle">
            Books that inspire, guide and transform.
          </p>
        </div>

        <div className="featured-books__grid">
          {books.map((book) => (
            <article className="featured-books__card" key={book.id}>
              <div className="featured-books__image-wrapper">
                <img
                  src={book.image}
                  alt={`${book.title} book cover`}
                  className="featured-books__image"
                />
              </div>

              <div className="featured-books__details">
                <h3 className="featured-books__book-title">
                  {book.title}
                </h3>

                <p className="featured-books__description">
                  {book.description}
                </p>

                <div className="featured-books__actions">
                  <Link to="/books" className="featured-books__button">
                    Buy on Amazon
                  </Link>

                  <Link
                    to="/contact"
                    className="featured-books__button featured-books__button--enquire"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;
