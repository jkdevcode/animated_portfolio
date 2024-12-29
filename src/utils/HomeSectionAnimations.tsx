import { inView, animate } from "framer-motion";

const aboutMeAnimation = () => {
  const aboutMe = document.querySelectorAll(".aboutMe");
  inView(aboutMe, () => {
    animate(
      aboutMe,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateX(-100%)", "none"],
      },
      { duration: 0.5, delay: 0.2 }
    );
  });
};

const horizontalImageAnimation = () => {
  const horizontalImage = document.querySelectorAll(".horizontalImage");

  inView(horizontalImage, () => {
    animate(
      horizontalImage,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateY(-100%)", "none"],
      },
      { duration: 0.5, delay: 0.2 }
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
