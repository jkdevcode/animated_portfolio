import { Card, CardBody } from "@nextui-org/react";
import { AboutMeMock } from "../mocks/mock-about-me";

// data about me
const { aboutMe, greeting, description } = AboutMeMock[0];

function AboutMeSection() {
  return (
    <>
      <Card className="p-2 col-span-full lg:row-start-1 lg:row-span-1 lg:col-span-2  opacity-0 mobile-animation aboutMe">
        <CardBody className="gap-2">
          <h1 className="text-3xl font-bold">{aboutMe}</h1>
          <h2 className=" text-zinc-300  py-2">{greeting}</h2>
          <div className="text-lg text-zinc-300 text-justify">
            {description}
          </div>
        </CardBody>
      </Card>
    </>
  );
}

export default AboutMeSection;
