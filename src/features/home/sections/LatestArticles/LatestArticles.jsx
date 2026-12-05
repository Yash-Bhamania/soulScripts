
import { Link } from "react-router";
import "./LatestArticles.scss";

const articles = [
  {
    id: 1,
    title: "Peace Within",
    description: "Discover the importance of finding peace within yourself.",
    image: `${import.meta.env.BASE_URL}images/articles/articles1.png`,
  },
  {
    id: 2,
    title: "The Journey of Growth",
    description: "Small steps and meaningful changes lead to personal growth.",
    image: `${import.meta.env.BASE_URL}images/articles/articles2.png`,
  },
  {
    id: 3,
    title: "Moments of Reflection",
    description: "Take a moment to reflect and understand life's deeper meaning.",
    image: `${import.meta.env.BASE_URL}images/articles/articles3.png`,
  },
];

const LatestArticles = () => {
  return (
    <section className="latest-articles">
      <div className="container">
        <div className="latest-articles__header">
          <div>
            <h2 className="latest-articles__title">
              Latest Articles
            </h2>

            <p className="latest-articles__subtitle">
              Thoughts, reflections and life insights.
            </p>
          </div>

          <Link to="/articles" className="latest-articles__view-all">
            View All Articles <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="latest-articles__grid">
          {articles.map((article) => (
            <article className="latest-articles__card" key={article.id}>
              <div className="latest-articles__image-wrapper">
                <img
                  src={article.image}
                  alt={article.title}
                  className="latest-articles__image"
                />
              </div>

              <div className="latest-articles__content">
                <h3 className="latest-articles__article-title">
                  {article.title}
                </h3>

                <p className="latest-articles__description">
                  {article.description}
                </p>

                <Link
                  to="/articles"
                  className="latest-articles__read-more"
                >
                  Read More <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
