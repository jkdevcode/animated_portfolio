import Footer from "../components/Footer";
import NavbarSection from "../components/Navbar";

function Projects() {
  return (
    <>
    <main className="dark text-foreground bg-background min-h-screen px-6 sm:px-10 md:px-16 lg:px-40 xl:px-60">
        <NavbarSection />
        <div className="pb-12 max-w-6xl m-auto overflow-hidden 2xl:overflow-visible">
          <Footer />
        </div>
      </main>
    </>
  );
}

export default Projects;
