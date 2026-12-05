
import UpcomingBookCard from "../../../../components/UpcomingBookCard/UpcomingBookCard";
import "./UpcomingBooks.scss";


const UpcomingBooks = () => {
  const upcomingBooks = [
    {
      id: 1,
      title: "A New Book",
      description:
        "More details about this upcoming publication will be shared soon.",
      status: "Coming Soon",
    },
    {
      id: 2,
      title: "Another Upcoming Book",
      description:
        "More details about this upcoming publication will be shared soon.",
      status: "Coming Soon",
    },
  ];

  return (
    <section className="upcoming-books">
      <div className="container">
        <div className="upcoming-books__header">
          <p className="upcoming-books__eyebrow">
            COMING SOON
          </p>

          <h2 className="upcoming-books__title">
            Upcoming Books
          </h2>

          <p className="upcoming-books__description">
            Discover what's coming next. Explore upcoming
            publications and get a glimpse of the ideas
            they will bring to readers.
          </p>
        </div>

        <div className="upcoming-books__grid">
          {upcomingBooks.map((book) => (
            <UpcomingBookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingBooks;
