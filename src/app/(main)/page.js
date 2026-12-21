import FAQSection from "../components/homepage/FAQSection";
import FinalCTA from "../components/homepage/FinalCTA";
import HeroSection from "../components/homepage/HeroSection";
import HowItWorks from "../components/homepage/HowItWorks";
import LearningCategories from "../components/homepage/LearningCategories";
import WhySylora from "../components/homepage/WhySylora";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <LearningCategories/>
      <WhySylora/>
      <FAQSection/>
      <FinalCTA/>
    </div>
  );
}
