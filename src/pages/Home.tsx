import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import ProfileSection from "../components/ProfileSection";
import AboutMeSection from "../components/AboutMeSection";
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
      <main className="dark text-foreground bg-background min-h-screen">
        {/* Navbar */}
        <NavbarSection />
        <div className="p-4 pb-12 max-w-6xl m-auto overflow-hidden 2xl:overflow-visible">
          {/* Profile */}
        <ProfileSection />
          {/* About me */}
       <AboutMeSection />
        </div>
      </main>
    </>
  );
}

export default Home;
