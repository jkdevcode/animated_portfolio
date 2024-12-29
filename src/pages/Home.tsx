import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import HomeAnimations from "../utils/HomeSectionAnimations";
import "../index.css";

function Home() {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    if (mq.matches) {
      HomeAnimations.horizontalImageAnimation();
    } else {
      HomeAnimations.mobileAnimation();
    }
  }, []);
  return (
    <>
      <main className="dark text-foreground bg-background min-h-screen">
        <NavbarSection />
        <h1 className="text-white text-3xl text-center">Hello home</h1>
        {/* horizontal img */}
        <div className="hidden lg:block lg:row-start-1 lg:row-span-2 lg:col-start-3 lg:h-[350px] rounded-xl relative opacity-0 mobile-animation horizontalImage">
          <img
            src="profile_2227x1286.jpg"
            alt="profile image"
            style={{
              width: "50%",
              height: "50%",
              objectFit: "cover",
              borderRadius: "15px",
            }}
            loading="lazy"
          />
        </div>
      </main>
    </>
  );
}

export default Home;
