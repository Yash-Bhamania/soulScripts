import { Feather } from "lucide-react";
import AboutAuthor from "./sections/AboutAuthor/AboutAuthor";
import Hero from "./sections/Hero/Hero";
import FeaturedBooks from "./sections/FeaturedBooks/FeaturedBooks";
import LatestArticles from "./sections/LatestArticles/LatestArticles";
import ReflectionBanner from "./sections/ReflectionBanner/ReflectionBanner";

const Home = () => {
  return (
    <section className="home-page">
    
        <Hero />
        <AboutAuthor />
<FeaturedBooks />
<ReflectionBanner />
<LatestArticles />

    </section>
  );
};

export default Home;
