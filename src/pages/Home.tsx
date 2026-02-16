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
      <Seo title="Home - Dario Zamora" description="Hi, I'm Dario and you've found my cozy place on the Internet. Here you can find information about my Internet activity and much more." />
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
