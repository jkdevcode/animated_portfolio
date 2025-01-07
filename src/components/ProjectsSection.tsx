import { useEffect } from "react";
import { Link } from "react-router-dom";

import { Card, CardBody } from "@nextui-org/card";
import { Chip } from "@nextui-org/chip";

import { ProjectModel, TechnologyType } from "../models/ProjectsModels";
// import { GithubSVG, LinkSVG } from "./icons";
import { GithubSVG, LinkSVG } from "../assets/icons";
import ProjectsSectionAnimations from "../utils/ProjectsSectionAnimations";

function ProjectsSection(project: ProjectModel) {
  const {
    description,
    title,
    icon,
    imgUrl,
    videoUrl,
    technologies,
    githubUrl,
    websiteUrl,
  } = project;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return ProjectsSectionAnimations.mobileAnimation();

    ProjectsSectionAnimations.titleAnimation();
    ProjectsSectionAnimations.videoAnimation();
    ProjectsSectionAnimations.descriptionAnimation();
    ProjectsSectionAnimations.websiteUrlAnimation();
    ProjectsSectionAnimations.githubUrlAnimation();
  }, []);

  return (
    <>
      <div className="grid grid-row-2 lg:grid-rows-4 grid-cols-4 gap-5 pb-4 overflow-hidden">
        <div className="flex lg:hidden items-center col-span-full lg:row-start-1 lg:row-end-2 lg:col-start-1 lg:col-end-5 text-3xl font-bold text-white opacity-0 titleSection mobile-animation">
          <span className="bg-[#303036] p-2 rounded-md mr-2"> {icon}</span>
          {title}
        </div>

        <div className="col-span-full lg:row-start-1 lg:row-end-4 lg:col-start-1 lg:col-end-3 opacity-0 videoSection mobile-animation ">
          <video
            className="rounded-xl  border-1 border-[#212121]"
            style={{
              width: "100%",
              height: "95%",
              objectFit: "cover",
            }}
            autoPlay
            loop
            playsInline
            poster={imgUrl}
            src={videoUrl}
          ></video>
        </div>

        <Card className="col-span-full lg:row-start-1 lg:row-end-3 lg:col-start-3 lg:col-end-5 lg:min-h-[250px] opacity-0 mobile-animation descriptionCard">
          <CardBody className="text-gray-400 text-lg flex justify-between gap-4">
            <div className="hidden lg:flex col-span-full lg:row-start-1 lg:row-end-2 lg:col-start-1 lg:col-end-5 text-3xl font-bold text-white opacity-0 mobile-animation titleSection">
              <span className="bg-[#303036] p-2 rounded-md mr-2"> {icon}</span>
              {title}
            </div>
            {description}
            <div className=" flex flex-wrap gap-2">
              {(technologies || []).map(
                ({ name, icon }: TechnologyType, index: number) => (
                  <Chip key={`technology-item-${index}`} size="sm">
                    <span className="flex items-center gap-2">
                      {icon}
                      {name}
                    </span>
                  </Chip>
                )
              )}
            </div>
          </CardBody>
        </Card>

        <Card
          isHoverable
          className={`${
            websiteUrl === "NONE" && "hidden"
          } col-span-2 lg:row-start-3 lg:row-end-4 lg:col-start-3 lg:max-h-24 lg:col-end-4 opacity-0 githubUrlCard mobile-animation`}
        >
          <Link
            to={websiteUrl}
            rel="noopener noreferrer"
            target="_blank"
            className="min-h-full flex justify-center items-center"
          >
            <CardBody className="justify-center items-center">
              {!websiteUrl ? (
                <h2 className="font-bold text-xl text-gray-400 text-center">
                  Coming Soon!
                </h2>
              ) : (
                <LinkSVG />
              )}
            </CardBody>
          </Link>
        </Card>

        <Card
          isHoverable
          className={`${
            websiteUrl === "NONE"
              ? "lg:col-start-3 col-span-4"
              : "lg:col-start-4 col-span-2"
          }  lg:row-start-3 lg:row-end-4 lg:max-h-24 lg:col-end-5 opacity-0 websiteUrlCard mobile-animation`}
        >
          <Link
            to={githubUrl}
            rel="noopener noreferrer"
            target="_blank"
            className="min-h-full flex justify-center items-center"
          >
            <CardBody className="justify-center items-center">
              <GithubSVG />
            </CardBody>
          </Link>
        </Card>
      </div>
    </>
  );
}
export default ProjectsSection;
