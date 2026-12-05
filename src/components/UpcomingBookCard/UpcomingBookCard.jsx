
import "./UpcomingBookCard.scss";

const UpcomingBookCard = ({ book }) => {
  const { title, description, status } = book;

  return (
    <article className="upcoming-book-card">
      <div className="upcoming-book-card__cover">
        <span>Book Cover</span>
        <span>Coming Soon</span>
      </div>

      <div className="upcoming-book-card__content">
        <span className="upcoming-book-card__status">
          {status}
        </span>

        <h3 className="upcoming-book-card__title">
          {title}
        </h3>

        <p className="upcoming-book-card__description">
          {description}
        </p>
      </div>
    </article>
  );
};

export default UpcomingBookCard;
