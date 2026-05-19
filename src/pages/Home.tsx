import { useEffect } from "react";
import Seo from "../components/Helmet";
import NavbarSection from "../components/Navbar";
import ProfileSection from "../components/ProfileSection";
import AboutMeSection from "../components/AboutMeSection";
import LanguagesSection from "../components/LanguagesSection";
import Footer from "../components/Footer";
import HomeAnimations from "../utils/HomeSectionAnimations";

function Home() {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    if (mq.matches) {
      HomeAnimations.horizontalImageAnimation();
      HomeAnimations.aboutMeAnimation();
    } else {
      HomeAnimations.mobileAnimation();
    }
  }, []);

  return (
    <>
      <Seo title="Home - Dario Zamora" description="Backend engineer focused on Node.js, TypeScript, NestJS, APIs, MySQL, and Docker, with full stack projects built around practical backend systems." />
      <main className="text-foreground bg-background min-h-screen px-6 sm:px-10 md:px-16 lg:px-40 xl:px-60">
        <NavbarSection />
        <ProfileSection />
        <AboutMeSection />
        <LanguagesSection />
        <Footer />
      </main>
    </>
  );
}

export default Home;
