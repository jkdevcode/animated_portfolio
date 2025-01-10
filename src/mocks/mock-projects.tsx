import {
  HTMLSVG,
  CSSSVG,
  ExpressSVG,
  JavascriptSVG,
  MagentaKitchenSVG,
  MysqlSVG,
  ReactSVG,
  ShadcnLandingSVG,
  ShopApiSVG,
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
    icon: <MagentaKitchenSVG />,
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
      "Proyecto que muestra mis habilidades en diseño y desarrollo web, destacando conceptos como tipografía, diseño en grid, formularios interactivos y un carrito de compras funcional.",
    imgUrl: "videos/mi-sitio-web.png",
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
      "Proyecto que facilita la adopción de mascotas, permitiendo a los usuarios adoptar y a los administradores gestionar registros y adopciones. Incluye notificaciones y gráficos sobre el estado de las mascotas.",
    imgUrl: "videos/adopt-pets.png",
    videoUrl: "videos/loco.mp4",
    githubUrl: "https://github.com/josedvargas31/PurrfectMatch_full_app",
    websiteUrl: "NONE",
  },
  {
    icon: <ShadcnLandingSVG />,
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
      "Proyecto de tareas personalizable. La aplicación permite agregar, eliminar y visualizar tareas de manera sencilla. Además, cuenta con un diseño moderno y responsive que mejora la experiencia del usuario en cualquier dispositivo.",
    imgUrl: "videos/to-do-list.png",
    videoUrl: "videos/to-do-list.mp4",
    githubUrl: "https://github.com/josedvargas31/pending_tasks_react_ts",
    websiteUrl: "https://josedvargas31.github.io/pending_tasks_react_ts",
  },
  {
    icon: <ShopApiSVG />,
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
        name: "Swagger",
        icon: <SwaggerSVG color="#85EA2D" size={16} />,
      },
    ],
    description:
      "Proyecto de gestión de tareas en NestJS con Prisma, que permite operaciones CRUD de manera intuitiva. Incluye una API RESTful documentada con Swagger para facilitar la integración con otros sistemas.",
    imgUrl: "videos/nestjs-tasks.png",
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
