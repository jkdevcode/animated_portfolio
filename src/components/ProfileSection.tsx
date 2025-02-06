import SplitText from "../utils/SplitText";
import { Avatar } from "@nextui-org/react";
import { ProfileMock } from "../mocks/mock-profile";

// data profile
const { profileName, title, interests, img, imgHover } = ProfileMock;

function ProfileSection() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <>
      <div className="p-4 pb-12 max-w-6xl m-auto overflow-hidden 2xl:overflow-visible">
        <div className="grid lg:grid-cols-2 items-center gap-8 py-5">
          {/* profile */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center justify-start group">
              
              <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-stone-800 via-stone-500 to-stone-800 dark:from-stone-100 dark:via-stone-100 dark:to-stone-100 text-3xl sm:text-4xl md:text-7xl lg:text-4xl xl:text-5xl font-bold py-8 cursor-pointer group-hover:from-indigo-400 group-hover:via-teal-400 group-hover:to-red-500 dark:group-hover:from-indigo-300 dark:group-hover:via-teal-300 dark:group-hover:to-red-400">
                {profileName}
              </h1>

              <div className="relative pb-10">
                <Avatar
                  src={img}
                  alt="img principal"
                  className="object-cover w-10 h-10 md:w-20 md:h-20 lg:w-14 lg:h-14 rounded-full transition-opacity duration-500 group-hover:opacity-0"
                />
                <Avatar
                  src={imgHover}
                  alt="img hover"
                  className="absolute top-0 left-0 object-cover w-10 h-10 md:w-20 md:h-20 lg:w-14 lg:h-14 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>

            <SplitText
              text={title}
              className="text-zinc-400 md:text-xl dark:hover:text-slate-300 hover:text-slate-700 pb-2  font-semibold"
              delay={100}
              animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
              animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
              // easing="easeOutCubic"
              threshold={0.2}
              rootMargin="-50px"
              onLetterAnimationComplete={handleAnimationComplete}
            />

            <p className="text-zinc-400 md:text-sm dark:hover:text-slate-300 hover:text-slate-700  font-semibold">
              {interests}
            </p>
          </div>

          {/* Image horizontal */}
          <div className="lg:h-[350px] rounded-xl relative overflow-hidden opacity-0 mobile-animation horizontalImage">
            <img
              src="profile_1000x577.webp"
              alt="profile image"
              className="w-full h-full object-cover rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileSection;
