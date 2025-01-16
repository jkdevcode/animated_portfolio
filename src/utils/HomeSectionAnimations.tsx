import { inView, animate } from "framer-motion";

const horizontalImageAnimation = () => {
  const horizontalImage = document.querySelectorAll(".horizontalImage");

  inView(horizontalImage, () => {
    animate(
      horizontalImage,
      {
        opacity: [0, 0.5, 1],
        transform: ["scale(0.8) translateX(100%)", "scale(1) translateX(0%)"],
      },
      { duration: 0.8, delay: 0.2 }
    );
  });
};

const aboutMeAnimation = () => {
  const aboutMe = document.querySelectorAll(".aboutMe");
  inView(aboutMe, () => {
    animate(
      aboutMe,
      {
        opacity: [0, 1],
        transform: [
          "translateX(-100%)",
          "translateX(0%)",
          "translateX(-10%)",
          "translateX(0%)",
        ],
      },
      { duration: 1.2, delay: 0.4 }
    );
  });
};

const mobileAnimation = () => {
  inView(".mobile-animation", (info) => {
    animate(info.target, { opacity: 1 }, { duration: 0.5, delay: 0.2 });
  });
};

export default {
  aboutMeAnimation,
  horizontalImageAnimation,
  mobileAnimation,
};
