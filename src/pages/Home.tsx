import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import HomeAnimations from "../utils/HomeSectionAnimations";
import { AboutMeMock } from "../mocks/mock-about-me";
import { ProfileMock } from "../mocks/mock-profile";
import FadeIn from "../utils/FadeIn";

// NextUI
import { Avatar } from "@nextui-org/react";

const { profileName, title, interests, img, imgHover } = ProfileMock;
// data about me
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
          <div className="grid lg:grid-cols-2 items-center gap-8 py-5">
            
            {/* profile */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center justify-start group">
                <FadeIn duration={2} delay={0.2}>
                  <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-stone-800 via-stone-500 to-stone-800 dark:from-stone-100 dark:via-stone-100 dark:to-stone-100 text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold py-8 cursor-pointer group-hover:from-indigo-400 group-hover:via-teal-400 group-hover:to-red-500 dark:group-hover:from-indigo-300 dark:group-hover:via-teal-300 dark:group-hover:to-red-400">
                    {profileName}
                  </h1>
                </FadeIn>

                <div className="relative pb-10">
                  <Avatar
                    src={img}
                    alt="img principal"
                    className="object-cover w-14 h-14 rounded-full transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <Avatar
                    src={imgHover}
                    alt="img hover"
                    className="absolute top-0 left-0 object-cover w-14 h-14 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </div>

              <FadeIn duration={2} delay={0.4}>
                <h3 className="text-zinc-400 md:text-xl hover:text-slate-300 pb-2  font-semibold">
                  {title}
                </h3>
              </FadeIn>
              <FadeIn duration={2} delay={0.6}>
                <p className="text-zinc-400 md:text-sm hover:text-slate-300  font-semibold">
                  {interests}
                </p>
              </FadeIn>
            </div>

            {/* Image horizontal */}
            <div className="lg:h-[350px] rounded-xl relative overflow-hidden opacity-0 mobile-animation horizontalImage">
              <img
                src="profile_2227x1286.jpg"
                alt="profile image"
                className="w-full h-full object-cover rounded-xl"
                loading="lazy"
              />
            </div>
          </div>
          {/* About me */}
          <div className="p-2 col-span-full lg:row-start-1 lg:row-span-1 lg:col-span-2  opacity-0 mobile-animation aboutMe">
            <div className="gap-2">
              <h1 className="text-3xl font-bold">{aboutMe}</h1>
              <h2 className=" text-zinc-300  py-2">{greeting}</h2>
              <div className="text-lg text-zinc-300 text-justify">
                {description}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
