import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import Footer from "../components/Footer";
import ContactMeSection from "../components/ContactMeSection";
import Seo from "../components/Helmet";

// animations
import contactAnimation from "../utils/ContactSectionAnimations";
// import MulticursorAnimation from "../utils/MulticursorAnimation";

function Contact() {
  // const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    // setIsDesktop(mq.matches);

    if (mq.matches) {
      contactAnimation.emailAnimation();
      contactAnimation.githubAnimation();
      contactAnimation.linkedInAnimation();
      contactAnimation.horizontalImageAnimation();
    } else {
      contactAnimation.mobileAnimation();
    }
  }, []);

  return (
    <>
      <Seo
        title="Contact - Dario Zamora"
        description="Interested in collaborating or have any questions? Contact me! I'm open to new opportunities and exciting projects."
      />
      <main className="text-foreground bg-background min-h-screen px-3 sm:px-10 md:px-16 xl:px-28">
        {/* Navbar */}
        <NavbarSection />

        {/* Contact */}
        <ContactMeSection />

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

export default Contact;
