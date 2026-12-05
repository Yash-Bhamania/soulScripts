
import { Link } from "react-router";
import "./BookCard.scss";

const BookCard = ({ book }) => {
  const { title, description, cover, amazonUrl } = book;

  return (
    <article className="book-card">
      <div className="book-card__image">
        <img src={cover} alt={`${title} book cover`} />
      </div>

      <div className="book-card__content">
        <h3 className="book-card__title">{title}</h3>

        <p className="book-card__description">
          {description}
        </p>

        <div className="book-card__actions">
          <a
            href={amazonUrl}
            className="book-card__button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy on Amazon
          </a>

          <Link to="/contact" className="book-card__link">
            Enquire Now <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
