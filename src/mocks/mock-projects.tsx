import {
  HTMLSVG,
  CSSSVG,
  ExpressSVG,
  JavascriptSVG,
  ToDoListSVG,
  MysqlSVG,
  ReactSVG,
  ShadcnLandingSVG,
  TasksApiSVG,
  SwaggerSVG,
  TailwindSVG,
  TypescriptSVG,
  // LaravelSVG,
  // AngularSVG,
  AxiosSVG,
  NestJsSVG,
  PrismaSVG,
  NextUISVG,
} from "../assets/icons";
import { ProjectModel } from "../models/ProjectsModels";

export const ProjectList: ProjectModel[] = [
  {
    icon: <ShadcnLandingSVG />,
    title: "Mi sitio web",
    subtitle: ". . .",
    technologies: [
      {
        name: "HTML",
        icon: <HTMLSVG color="#FF5225" size={16} />,
      },
      {
        name: "CSS",
        icon: <CSSSVG color="#1572B6" size={16} />,
      },
      {
        name: "JavaScript",
        icon: <JavascriptSVG color="#F7DF1E" size={16} />,
      },
    ],
    description:
      "Project that showcases my web design and development skills, highlighting concepts such as typography, grid layout, interactive forms and a functional shopping cart.",
    imgUrl: "videos/mi-sitio-web.webp",
    videoUrl: "videos/mi-sitio-web.mp4",
    githubUrl: "https://github.com/josedvargas31/my-sitio-web/",
    websiteUrl: "https://josedvargas31.github.io/my-sitio-web/",
  },
  {
    icon: <ShadcnLandingSVG />,
    title: "Purrfect Match",
    subtitle: ". . .",
    technologies: [
      {
        name: "React",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },
      {
        name: "React Native",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },
      {
        name: "Tailwind",
        icon: <TailwindSVG color="#06B6D4" size={16} />,
      },
      {
        name: "NextUI",
        icon: <NextUISVG color="#000000" size={16} />,
      },
      {
        name: "JavaScript",
        icon: <JavascriptSVG color="#F7DF1E" size={16} />,
      },
      {
        name: "Express",
        icon: <ExpressSVG color="#000000" size={16} />,
      },
      {
        name: "Axios",
        icon: <AxiosSVG color="#06B6D4" size={16} />,
      },
      {
        name: "MySQL",
        icon: <MysqlSVG color="" size={30} />,
      },
    ],
    description:
      "Project that facilitates pet adoption, allowing users to adopt and administrators to manage records and adoptions. Includes notifications and graphics on the status of pets.",
    imgUrl: "videos/adopt-pets.webp",
    videoUrl: "videos/loco.mp4",
    githubUrl: "https://github.com/josedvargas31/PurrfectMatch_full_app",
    websiteUrl: "NONE",
  },
  {
    icon: <ToDoListSVG />,
    title: "To Do List",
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
      "Customizable Task Project. The app allows you to easily add, delete, and view tasks. It also features a modern, responsive design that improves the user experience on any device.",
    imgUrl: "videos/to-do-list.webp",
    videoUrl: "videos/to-do-list.mp4",
    githubUrl: "https://github.com/josedvargas31/pending_tasks_react_ts",
    websiteUrl: "https://josedvargas31.github.io/pending_tasks_react_ts",
  },
  {
    icon: <TasksApiSVG />,
    title: "Task API",
    subtitle: "Tasks back-end",
    technologies: [
      {
        name: "NestJs",
        icon: <NestJsSVG color="#E0234E" size={16} />,
      },
      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "JavaScript",
        icon: <JavascriptSVG color="#F7DF1E" size={16} />,
      },
      {
        name: "Prisma",
        icon: <PrismaSVG color="#D2D2D2" size={16} />,
      },
      {
        name: "MySQL",
        icon: <MysqlSVG color="" size={30} />,
      },
      {
        name: "Swagger",
        icon: <SwaggerSVG color="#85EA2D" size={16} />,
      },
    ],
    description:
      "Task management project in NestJS with Prisma, allowing for intuitive CRUD operations. Includes a RESTful API documented with Swagger for easy integration with other systems.",
    imgUrl: "videos/nestjs-tasks.webp",
    videoUrl: "",
    githubUrl: "https://github.com/josedvargas31/nestjs-tasks-crud",
    websiteUrl: "NONE",
  },
  // {
  //   icon: <ShadcnLandingSVG />,
  //   title: "Users List",
  //   subtitle: ". . .",
  //   technologies: [
  //     {
  //       name: "Laravel",
  //       icon: <LaravelSVG color="#f55240" size={16} />,
  //     },
  //     {
  //       name: "Axios",
  //       icon: <AxiosSVG color="#06B6D4" size={16} />,
  //     },
  //     {
  //       name: "Tailwind",
  //       icon: <TailwindSVG color="#06B6D4" size={16} />,
  //     },
  //   ],
  //   description:
  //     "Sistema web dinamico que busca optimizar la gestión de usuarios en sus aplicaciones. Su interfaz intuitiva y funcionalidades completas permiten crear, modificar y eliminar registros de manera rápida y segura.",
  //   imgUrl: "videos/laravel-users.png",
  //   videoUrl: "videos/laravel-users.mp4",
  //   githubUrl: "https://github.com/josedvargas31/crudLaravel",
  //   websiteUrl: "NONE",
  // },
];
