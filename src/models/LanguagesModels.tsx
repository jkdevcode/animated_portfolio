export type LanguagesModel = {
  variable: string;
  namevariable: string;
  backend: {
    title: string;
    runtimeLabel: string;
    runtime: string[];
    frameworksLabel: string;
    frameworks: string[];
    languagesLabel: string;
    languages: string[];
  };
  frontend: {
    title: string;
    frameworksLabel: string;
    frameworks: string[];
    stylingLabel: string;
    styling: string[];
  };
  databases: {
    title: string;
    items: string[];
  };
  devops: {
    title: string;
    deploymentLabel: string;
    deployment: string[];
    containersLabel: string;
    containers: string[];
  };
  equalsign: string;
  coma: string;
  colon: string;
  openbrace: string;
  closedbrace: string;
  openbracket: string;
  closedbracket: string;
};
