import { useEffect } from "react";
import NavbarSection from "../components/Navbar";
import Footer from "../components/Footer";
import ContactMeSection from "../components/ContactMeSection";

// animations
import contactAnimation from "../utils/ContactSectionAnimations";
import MulticursorAnimation from "../utils/MulticursorAnimation";

function Contact() {
  const mq = window.matchMedia("(min-width: 1024px)");

  useEffect(() => {
    if (!mq.matches) return contactAnimation.mobileAnimation();

    contactAnimation.emailAnimation();
    contactAnimation.githubAnimation();
    contactAnimation.linkedInAnimation();
    contactAnimation.horizontalImageAnimation();
  });

  return (
    <>
      <main className="text-foreground bg-background min-h-screen px-3 sm:px-3 xl:px-28">
        <NavbarSection />
        <ContactMeSection />
        
        <div className="fixed inset-0 pointer-events-none z-50">
          <MulticursorAnimation />
        </div>
        <Footer />
      </main>
    </>
  );
}

export default Contact;
