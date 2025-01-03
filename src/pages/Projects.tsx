import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import { ProjectList } from "../mocks/mock-projects";
import { ProjectModel } from "../models/ProjectsModels";

function Projects() {
  return (
    <>
      <main className=" dark text-foreground bg-background  flex flex-col gap-2">
        <NavbarSection />
        <div className="max-w-6xl m-auto overflow-hidden 2xl:overflow-visible">
          
          {ProjectList.map((project: ProjectModel) => (
            <ProjectsSection
              key={`project-item-${project.title}`}
              {...project}
            />
          ))}
          <Footer />
        </div>
      </main>
    </>
  );
}

export default Projects;

