
import "./ArticleCategories.scss";

const ArticleCategories = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    "All Articles",
    "Spirituality & Philosophy",
    "Human Relationships",
    "Personal Development",
    "Organisational Development",
    "Social Awareness",
  ];

  return (
    <section className="article-categories">
      <div className="container">
        <div className="article-categories__header">
          <p className="article-categories__eyebrow">
            EXPLORE BY TOPIC
          </p>

          <h2 className="article-categories__title">
            Article Categories
          </h2>
        </div>

        <div className="article-categories__list">
          {categories.map((category) => (
            <button
              className={`article-categories__item ${
                selectedCategory === category ? "active" : ""
              }`}
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticleCategories;
