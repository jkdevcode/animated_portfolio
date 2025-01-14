import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import { ProjectList } from "../mocks/mock-projects";
import { ProjectModel } from "../models/ProjectsModels";
import MulticursorAnimation from "../utils/MulticursorAnimation";

function Projects() {
  return (
    <>
      <main className="text-foreground bg-background min-h-screen px-3 sm:px-3 xl:px-28">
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
        <div className="fixed inset-0 pointer-events-none z-50">
          <MulticursorAnimation />
        </div>
      </main>
    </>
  );
}

export default Projects;
