import {
  ExpressSVG,
  JavascriptSVG,
  MysqlSVG,
  ReactSVG,
  ShadcnLandingSVG,
  TasksApiSVG,
  SwaggerSVG,
  TailwindSVG,
  TypescriptSVG,
  AxiosSVG,
  NestJsSVG,
  PrismaSVG,
  NextUISVG,
  ViteSVG,
  DockerSVG,
  NginxSVG,
  GithubActionsSVG,
  PlaywrightSVG,
} from "../assets/icons";
import { ProjectModel } from "../models/ProjectsModels";

export const ProjectList: ProjectModel[] = [
  {
    icon: <ShadcnLandingSVG />,
    title: "TrackMyExpenses",
    subtitle: "Fullstack Web Application",
    technologies: [
      {
        name: "React",
        icon: <ReactSVG color="#61DAFB" size={16} />,
      },
      {
        name: "NestJS",
        icon: <NestJsSVG color="#E0234E" size={16} />,
      },
      {
        name: "TypeScript",
        icon: <TypescriptSVG color="#3178C6" size={16} />,
      },
      {
        name: "MySQL",
        icon: <MysqlSVG color="" size={30} />,
      },
      {
        name: "Prisma",
        icon: <PrismaSVG color="#D2D2D2" size={16} />,
      },
      {
        name: "Vite",
        icon: <ViteSVG color="#646CFF" size={16} />,
      },
      {
        name: "Docker",
        icon: <DockerSVG color="#2496ED" size={16} />,
      },
      {
        name: "Docker Compose",
        icon: <DockerSVG color="#2496ED" size={16} />,
      },
      {
        name: "Nginx",
        icon: <NginxSVG color="#009639" size={16} />,
      },
      {
        name: "GitHub Actions",
        icon: <GithubActionsSVG color="#2088FF" size={16} />,
      },
      {
        name: "Playwright",
        icon: <PlaywrightSVG color="#2EAD33" size={16} />,
      },
    ],
    description:
      "A full-stack expense management application with a backend built around NestJS, Prisma, and MySQL. It includes JWT authentication, report generation, Docker-based setup, automated CI/CD, and a structure designed to keep the API and data layer easy to maintain.",
    imgUrl: "videos/trackmyexpenses.webp",
    videoUrl: "",
    githubUrl: "https://github.com/jkdevcode/trackmyexpenses",
    websiteUrl: "NONE",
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
      "A pet adoption platform with an Express and MySQL backend that handles adoption records, admin management, and application data flow between clients and services.",
    imgUrl: "videos/adopt-pets.webp",
    videoUrl: "videos/loco.mp4",
    githubUrl: "https://github.com/jkdevcode/PurrfectMatch_full_app",
    websiteUrl: "NONE",
  },
  // Archived from public portfolio UI.
  // {
  //   icon: <ToDoListSVG />,
  //   title: "To Do List",
  //   subtitle: ". . .",
  //   technologies: [
  //     {
  //       name: "React",
  //       icon: <ReactSVG color="#61DAFB" size={16} />,
  //     },
  //     {
  //       name: "TypeScript",
  //       icon: <TypescriptSVG color="#3178C6" size={16} />,
  //     },
  //     {
  //       name: "Tailwind",
  //       icon: <TailwindSVG color="#06B6D4" size={16} />,
  //     },
  //   ],
  //   description:
  //     "Customizable Task Project. The app allows you to easily add, delete, and view tasks. It also features a modern, responsive design that improves the user experience on any device.",
  //   imgUrl: "videos/to-do-list.webp",
  //   videoUrl: "videos/to-do-list.mp4",
  //   githubUrl: "https://github.com/jkdevcode/pending_tasks_react_ts",
  //   websiteUrl: "https://jkdevcode.github.io/pending_tasks_react_ts",
  // },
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
      "Task management API built with NestJS, Prisma, and MySQL. It focuses on backend CRUD flows, database access through Prisma, and Swagger documentation for clear API integration.",
    imgUrl: "videos/nestjs-tasks.webp",
    videoUrl: "",
    githubUrl: "https://github.com/jkdevcode/nestjs-tasks-crud",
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
  //   githubUrl: "https://github.com/jkdevcode/crudLaravel",
  //   websiteUrl: "NONE",
  // },
];
