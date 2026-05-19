import { useEffect } from "react";
import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import { ProjectList } from "../mocks/mock-projects";
import { ProjectModel } from "../models/ProjectsModels";
import Seo from "../components/Helmet";
import ProjectsSectionAnimations from "../utils/ProjectsSectionAnimations";

function Projects() {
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
      <Seo
        title="Projects - Dario Zamora"
        description="A selection of full stack and backend-focused projects built with NestJS, Express, TypeScript, MySQL, Prisma, Docker, and API-first workflows."
      />
      <main className="text-foreground bg-background min-h-screen px-3 sm:px-10 2xl:px-24">
        <NavbarSection />
        <div className="flex flex-col gap-20 pt-5">
          {ProjectList.map((project: ProjectModel) => (
            <ProjectsSection
              key={`project-item-${project.title}`}
              {...project}
            />
          ))}
        </div>
        <Footer />
      </main>
    </>
  );
}

export default Projects;
