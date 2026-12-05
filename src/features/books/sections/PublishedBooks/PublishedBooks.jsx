
import "./PublishedBooks.scss";
import BookCard from "../../../../components/BookCard/BookCard";

const PublishedBooks = () => {
  const books = [
    {
      id: 1,
      title: "Book Title",
      description: "A short introduction to the book will appear here.",
      cover: "/public/images/Books/Book1.png",
      amazonUrl: "#",
    },
  ];

  return (
    <section className="published-books">
      <div className="container">
        <div className="published-books__header">
          <p className="published-books__eyebrow">
            THE AUTHOR'S COLLECTION
          </p>

          <h2 className="published-books__title">
            Published Books
          </h2>

          <p className="published-books__description">
            Explore the published works and discover
            the ideas behind each book.
          </p>
        </div>

        <div className="published-books__grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublishedBooks;
