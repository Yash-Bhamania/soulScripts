
import "./About.scss";
import AboutBiography from "./sections/AboutBiography/AboutBiography";
import AwardsRecognition from "./sections/AwardsRecognition/AwardsRecognition";
import LiteraryJourney from "./sections/LiteraryJourney/LiteraryJourney";
import PersonalPhilosophy from "./sections/PersonalPhilosophy/PersonalPhilosophy";
import ProfessionalBackground from "./sections/ProfessionalBackground/ProfessionalBackground";

const About = () => {
  return (
    <main className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="about-hero__eyebrow">THE PERSON BEHIND THE WORDS</p>
          <h1 className="about-hero__title">About the Author</h1>
          <p className="about-hero__description">
            Discover the journey, experiences and thoughts behind the
            words that inspire reflection and transformation.
          </p>
        </div>
      </section>

      {/* Author Biography */}
      <AboutBiography />

      {/* Literary Journey */}
     <LiteraryJourney />

      {/* Professional Background */}
      <ProfessionalBackground />

      {/* Awards and Recognition */}
      <AwardsRecognition />

      {/* Personal Philosophy */}
     <PersonalPhilosophy />
    </main>
  );
};

export default About;
