import React from "react";

// Usamos `interface` para definir el tipo `TechnologyType`
export type TechnologyType = {
  name: string;
  icon: React.ReactElement; // Usar React.ReactElement para ser más preciso
};

// Definimos el tipo del modelo del proyecto
export interface ProjectModel {
  icon: React.ReactElement;
  title: string;
  subtitle: string;
  technologies: TechnologyType[]; // Es un array de objetos de tipo `TechnologyType`
  description: string;
  imgUrl: string;
  videoUrl: string;
  githubUrl: string;
  websiteUrl: string;
}
