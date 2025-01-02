import {
  CSSSVG,
  ExpressSVG,
  JavascriptSVG,
  MagentaKitchenSVG,
  ReactHookFormSVG,
  ReactSVG,
  ShadcnLandingSVG,
  ShopApiSVG,
  SwaggerSVG,
  TailwindSVG,
  TypescriptSVG,
} from "../assets/icons";
import { ProjectModel } from "../models/ProjectsModels";

export const ProjectList: ProjectModel[] = [
  {
    icon: <ShadcnLandingSVG />,
    title: ". . .",
    subtitle: ". . .",
    technologies: [
      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "Tailwind",
        icon: <TailwindSVG color="#06B6D4" size={16} />,
      },
    ],
    description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore assumenda dolorem numquam, corrupti quam ipsa harum vel minima deserunt excepturi commodi.",
    imgUrl:
      "",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/",
    websiteUrl: "https://dariozamora.vercel.app/",
  },
  {
    icon: <ShadcnLandingSVG />,
    title: ". . .",
    subtitle: ". . .",
    technologies: [
      {
        name: "React",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },

      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "Tailwind",
        icon: <TailwindSVG color="#06B6D4" size={16} />,
      },
    ],
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore assumenda dolorem numquam, corrupti quam ipsa harum vel minima deserunt excepturi commodi.",
    imgUrl: "",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/",
    websiteUrl: "https://dariozamora.vercel.app/",
  },
  {
    icon: <MagentaKitchenSVG />,
    title: ". . .",
    subtitle: ". . .",
    technologies: [
      {
        name: "React",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },
      {
        name: "CSS Modules",
        icon: <CSSSVG color="#1572B6" size={16} />,
      },
    ],
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore assumenda dolorem numquam, corrupti quam ipsa harum vel minima deserunt excepturi commodi.",
    imgUrl: "",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/",
    websiteUrl: "https://dariozamora.vercel.app/",
  },
  {
    icon: <ShadcnLandingSVG />,
    title: ". . .",
    subtitle: ". . .",
    technologies: [
      {
        name: "JavaScript",
        icon: <JavascriptSVG color="#F7DF1E" size={16} />,
      },
      {
        name: "React",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },
      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "React Hook Form",
        icon: <ReactHookFormSVG color="#EC5990" size={16} />,
      },
    ],
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore assumenda dolorem numquam, corrupti quam ipsa harum vel minima deserunt excepturi commodi.",
    imgUrl: "",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/",
    websiteUrl: "https://dariozamora.vercel.app/",
  },
  {
    icon: <ShopApiSVG />,
    title: "API",
    subtitle: "Tasks back-end",
    technologies: [
      {
        name: "JavaScript",
        icon: <JavascriptSVG color="#F7DF1E" size={16} />,
      },
      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "Express",
        icon: <ExpressSVG color="#000000" size={16} />,
      },
      {
        name: "Swagger",
        icon: <SwaggerSVG color="#85EA2D" size={16} />,
      },
    ],
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore assumenda dolorem numquam, corrupti quam ipsa harum vel minima deserunt excepturi commodi.",
    imgUrl: "",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/",
    websiteUrl: "NONE",
  },
];
