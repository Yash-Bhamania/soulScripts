
import { useState } from "react";
import "./Articles.scss";

import ArticlesHero from "./sections/ArticlesHero/ArticlesHero";
import ArticleCategories from "./sections/ArticleCategories/ArticleCategories";
import LatestArticles from "./sections/LatestArticles/LatestArticles";

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");

  return (
    <main className="articles-page">
      <ArticlesHero />

      <ArticleCategories
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <LatestArticles selectedCategory={selectedCategory} />
    </main>
  );
};

export default Articles;
