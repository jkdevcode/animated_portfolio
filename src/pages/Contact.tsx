import NavbarSection from "../components/Navbar";
import MulticursorAnimation from "../utils/MulticursorAnimation";

function Contact() {
  return (
    <>
      <main className="dark text-foreground bg-background min-h-screen relative">
        <NavbarSection />
      <h1 className="text-white text-3xl text-center">Hello contact</h1>
      <div className="fixed inset-0 pointer-events-none z-50">
          <MulticursorAnimation />
        </div>
      </main>

    </>
  );
}

export default Contact;
