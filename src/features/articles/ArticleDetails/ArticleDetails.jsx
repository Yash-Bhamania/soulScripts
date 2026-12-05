
import { useParams, Link } from "react-router";
import articlesData from "../articlesData";
import "./ArticleDetails.scss";

const ArticleDetails = () => {
  const { slug } = useParams();

  const article = articlesData.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return (
      <main className="article-details">
        <div className="container">
          <h1>Article Not Found</h1>
          <Link to="/articles">Back to Articles</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="article-details">
      <section className="article-details__header">
        <div className="container">
          <span className="article-details__category">
            {article.category}
          </span>

          <h1 className="article-details__title">
            {article.title}
          </h1>

          <div className="article-details__meta">
            <span>By {article.author}</span>
            <span>{article.date}</span>
          </div>
        </div>
      </section>

      <section className="article-details__content-section">
        <div className="container">
          <article className="article-details__content">
            <div className="article-details__image">
              <img src={article.image} alt={article.title} />
            </div>

            <p className="article-details__intro">
              {article.description}
            </p>

            <div className="article-details__body">
              {article.content.map((section, index) => (
                <section key={index}>
                  <h2>{section.heading}</h2>

                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            <Link
              to="/articles"
              className="article-details__back-link"
            >
              ← Back to Articles
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
};

export default ArticleDetails;
