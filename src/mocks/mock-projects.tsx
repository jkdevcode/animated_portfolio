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
  LaravelSVG,
  AxiosSVG,
  AngularSVG,
} from "../assets/icons";
import { ProjectModel } from "../models/ProjectsModels";

export const ProjectList: ProjectModel[] = [
  {
    icon: <ShadcnLandingSVG />,
    title: "Users-list",
    subtitle: ". . .",
    technologies: [
      {
        name: "Laravel",
        icon: <LaravelSVG color="#f55240" size={16} />,
      },
      {
        name: "Axios",
        icon: <AxiosSVG color="#06B6D4" size={16} />,
      },
      {
        name: "Tailwind",
        icon: <TailwindSVG color="#06B6D4" size={16} />,
      },
    
    ],
    description:"Sistema web dinamico que busca optimizar la gestión de usuarios en sus aplicaciones. Su interfaz intuitiva y funcionalidades completas permiten crear, modificar y eliminar registros de manera rápida y segura.",
    imgUrl: "videos/laravel-users.png",
    videoUrl: "videos/laravel-users.mp4",
    githubUrl: "https://github.com/josedvargas31/crudLaravel",
    websiteUrl: "NONE",
  },
  {
    icon: <ShadcnLandingSVG />,
    title: "To-do-list",
    subtitle: ". . .",
    technologies: [
      {
        name: "Angular",
        icon: <AngularSVG color="#ff3333" size={16} />,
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
    description: "Proecto de tareas personalizable. La aplicación permite agregar, eliminar y visualizar tareas de manera sencilla. Además, cuenta con un diseño moderno y responsive que mejora la experiencia del usuario en cualquier dispositivo.",
    imgUrl: "videos/to-do-list.png",
    videoUrl: "videos/to-do-list.mp4",
    githubUrl: "https://github.com/josedvargas31/pending_tasks_react_ts",
    websiteUrl: "https://josedvargas31.github.io/pending_tasks_react_ts",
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
