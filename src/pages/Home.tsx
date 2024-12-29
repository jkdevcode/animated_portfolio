import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import HomeAnimations from "../utils/HomeSectionAnimations";
import { AboutMeMock } from "../mocks/mock-about-me";

// NextUI
import { Card, CardBody } from "@nextui-org/card";
import "../index.css";

const { aboutMe, greeting, description } = AboutMeMock[0];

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
        <NavbarSection />
        <div className="p-4 pb-12 max-w-6xl m-auto overflow-hidden 2xl:overflow-visible">
          <div className="grid grid-rows-8 grid-cols-4 lg:grid-cols-2 gap-5">
            {/* About me */}
            <Card className="p-4 col-span-full lg:row-start-1 lg:row-span-1 lg:col-span-2  opacity-0 mobile-animation aboutMe">
              <CardBody className="gap-2">
                <h1 className="text-3xl font-bold">{aboutMe}</h1>
                <h2 className=" text-zinc-300  py-2">{greeting}</h2>
                <div className="text-lg text-zinc-300 text-justify">
                  {description}
                </div>
              </CardBody>
            </Card>

            {/* horizontal img */}
            <div className="hidden lg:block lg:row-start-1 lg:row-span-2 lg:col-start-3 lg:h-[350px] rounded-xl relative opacity-0 mobile-animation horizontalImage">
              <img
                src="profile_2227x1286.jpg"
                alt="profile image"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "15px",
                }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
