import { Card, CardBody } from "@nextui-org/react";
import { AboutMeMock } from "../mocks/mock-about-me";

// data about me
const { aboutMe, greeting, description } = AboutMeMock[0];

function AboutMeSection() {
  return (
    <>
      <Card className="p-2 col-span-full lg:row-start-1 lg:row-span-1 lg:col-span-2  opacity-0 mobile-animation aboutMe">
        <CardBody className="gap-2">
          <h1 className="text-3xl dark:text-stone-100 text-slate-800 font-bold">
            {aboutMe}
          </h1>
          <h2 className=" dark:text-zinc-300 text-slate-700  py-2">
            {greeting}
          </h2>
          <div className="dark:text-zinc-300 text-slate-700 text-lg text-justify">
            {description}
          </div>
        </CardBody>
      </Card>
    </>
  );
}

export default AboutMeSection;
