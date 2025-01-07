import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import { ProjectList } from "../mocks/mock-projects";
import { ProjectModel } from "../models/ProjectsModels";

function Projects() {
  return (
    <>
      <main className=" dark text-foreground bg-background min-h-screen px-3 sm:px-3 xl:px-20">
      {/* <div className=" dark text-foreground bg-background min-h-screen px-6 sm:px-10 md:px-16 lg:px-40 xl:px-60"> */}
        <NavbarSection />
        <div className="flex flex-col gap-20 pt-10">
          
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

