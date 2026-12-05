
import { Link } from "react-router";
import articlesData from "../../articlesData";
import "./LatestArticles.scss";

const LatestArticles = ({ selectedCategory }) => {
  const filteredArticles =
    selectedCategory === "All Articles"
      ? articlesData
      : articlesData.filter(
          (article) => article.category === selectedCategory
        );

  return (
    <section className="articles-list">
      <div className="container">
        <div className="articles-list__header">
          <p className="articles-list__eyebrow">
            READ & REFLECT
          </p>

          <h2 className="articles-list__title">
            Latest Articles
          </h2>

          <p className="articles-list__description">
            Explore thoughts and perspectives that encourage
            learning, reflection and personal growth.
          </p>
        </div>

        <div className="articles-list__grid">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <article
                className="articles-list__card"
                key={article.id}
              >
                <span className="articles-list__category">
                  {article.category}
                </span>

                <h3 className="articles-list__card-title">
                  {article.title}
                </h3>

                <p className="articles-list__card-description">
                  {article.description}
                </p>

                <Link
                  to={`/articles/${article.slug}`}
                  className="articles-list__read-more"
                >
                  Read Article →
                </Link>
              </article>
            ))
          ) : (
            <p className="articles-list__empty">
              No articles available in this category yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
