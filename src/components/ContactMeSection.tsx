import { Link } from "react-router-dom";
import { Button } from "@nextui-org/button";
import { Card, CardBody } from "@nextui-org/card";
import { GithubSVG, LinkedInSVG, MailSVG } from "../assets/icons";
import { ContactMeMock } from "../mocks/mock-contact-me";
import { motion } from "framer-motion";

function ContactMeSection() {
  const { email, linkedIn, github } = ContactMeMock;

  const handleEmailClick = () => {
    const emailAddress = email?.trim();

    if (!emailAddress) {
      console.error("Email not configured");
      return;
    }

    // Validate basic email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      console.error("Invalid email format:", emailAddress);
      return;
    }

    const subject = encodeURIComponent("Mail from your Portfolio");
    window.location.href = `mailto:${emailAddress}?subject=${subject}`;
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-center pb-4 md:pb-8 lg:pb-14 xl:pb-28">
        {/* Columna izquierda: Cards */}
        <div className="flex flex-col gap-8 h-full">
          <Card className="flex-grow opacity-0 mobile-animation emailCard">
            <CardBody className="flex flex-row justify-center items-center gap-2">
              <Button
                className="dark:bg-[#303036] bg-[#F4F4F5]"
                onClick={handleEmailClick}
                startContent={<MailSVG />}
              >
                {email}
              </Button>
            </CardBody>
          </Card>

          <Card
            isHoverable
            className="flex-grow cursor-pointer opacity-0 mobile-animation linkedInCard"
          >
            <Link
              to={linkedIn}
              rel="noopener noreferrer"
              target="_blank"
              className="h-full flex justify-center items-center"
            >
              <CardBody
                className="flex justify-center items-center"
                onClick={() => window.open(`${linkedIn}`, "_blank")}
              >
                <LinkedInSVG />
              </CardBody>
            </Link>
          </Card>

          <Card
            isHoverable
            className="flex-grow cursor-pointer opacity-0 mobile-animation githubCard"
          >
            <Link
              to={github}
              rel="noopener noreferrer"
              target="_blank"
              className="h-full flex justify-center items-center"
            >
              <CardBody className="flex flex-col justify-center items-center gap-2">
                <GithubSVG />
                <h1 className="text-3xl dark:text-white text-gray-700 font-bold">
                  Github Profile
                </h1>
                <p className="text-xl text-gray-400 text-center">
                  Find more of my repositories
                </p>
              </CardBody>
            </Link>
          </Card>
        </div>

        {/* Columna derecha: Imagen */}
        <motion.div
          className="overflow-hidden bg-[#F3F5F6] dark:bg-[#050505] rounded-xl h-full horizontalImage mobile-animation"
          initial={{ padding: "0px" }}
          whileHover={{
            padding: "50px",
            // backgroundColor: "#050505",
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
        >
          <img
            src="iceberg_edited.png"
            alt="contact image"
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        </motion.div>
      </div>
    </>
  );
}

export default ContactMeSection;
