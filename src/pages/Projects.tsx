import { useEffect } from "react";

import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import { ProjectList } from "../mocks/mock-projects";
import { ProjectModel } from "../models/ProjectsModels";
import Seo from "../components/Helmet";
// animations
// import MulticursorAnimation from "../utils/MulticursorAnimation";
import ProjectsSectionAnimations from "../utils/ProjectsSectionAnimations";

function Projects() {
  // const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    // setIsDesktop(mq.matches);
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
        description="Check out my portfolio of projects. From intuitive interface design to robust web application development, here you'll find examples of my work and skills."
      />
      <main className="text-foreground bg-background min-h-screen px-3 sm:px-10 2xl:px-24">
        {/* Navbar */}
        <NavbarSection />

        {/* projects */}
        <div className="flex flex-col gap-20 pt-5">
          {ProjectList.map((project: ProjectModel) => (
            <ProjectsSection
              key={`project-item-${project.title}`}
              {...project}
            />
          ))}
        </div>

        {/* Footer */}
        <Footer />
        
        {/* Multicursor Animation */}
        {/* {isDesktop && (
          <div className="fixed inset-0 pointer-events-none z-50">
            <MulticursorAnimation />
          </div>
        )} */}
      </main>
    </>
  );
}

export default Projects;
