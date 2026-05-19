import { LanguagesModel } from "../models/LanguagesModels";
export const LanguageMock: LanguagesModel = {
  variable: "const ",
  namevariable: "stack ",
  backend: {
    title: "backend",
    runtimeLabel: "runtime",
    runtime: ['"Node.js"'],
    frameworksLabel: "frameworks",
    frameworks: ['"Express"', '"NestJS"'],
    languagesLabel: "languages",
    languages: ['"TypeScript"', '"JavaScript"'],
  },
  frontend: {
    title: "frontend",
    frameworksLabel: "frameworks",
    frameworks: ['"React"', '"Next.js"'],
    stylingLabel: "styling",
    styling: ['"TailwindCSS"', '"Bootstrap"'],
  },
  databases: {
    title: "databases",
    items: ['"MySQL"', '"PostgreSQL"'],
  },
  devops: {
    title: "devops",
    deploymentLabel: "deployment",
    deployment: ['"Vercel"', '"Railway"'],
    containersLabel: "containers",
    containers: ['"Docker"'],
  },
  equalsign: "= ",
  coma: ",",
  colon: ":",
  openbrace: "{",
  closedbrace: "}",
  openbracket: "[",
  closedbracket: "]",
};
