
import "./Books.scss";

import PublishedBooks from "./sections/PublishedBooks/PublishedBooks";
import UpcomingBooks from "./sections/UpcomingBooks/UpcomingBooks";

const Books = () => {
  return (
    <main className="books-page">
      {/* Books Hero */}
      <section className="books-hero">
        <div className="container">
          <p className="books-hero__eyebrow">
            WORDS THAT INSPIRE
          </p>

          <h1 className="books-hero__title">
            Explore the Books
          </h1>

          <p className="books-hero__description">
            Discover books that encourage reflection,
            personal growth and a deeper understanding of life.
          </p>
        </div>
      </section>

      <PublishedBooks />

      <UpcomingBooks />
    </main>
  );
};

export default Books;
