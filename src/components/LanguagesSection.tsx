import { motion } from "framer-motion";
import { LanguageMock } from "../mocks/mock-languages";

function LanguagesSection() {
  const {
    variable,
    namevariable,
    backend,
    frontend,
    databases,
    devops,
    equalsign,
    coma,
    colon,
    openbrace,
    closedbrace,
    openbracket,
    closedbracket,
  } = LanguageMock;

  const wordAnimation = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  const renderToken = (
    key: string,
    value: string,
    className: string,
  ) => (
    <motion.span key={key} variants={wordAnimation} className={className}>
      {value}
    </motion.span>
  );

  const renderArray = (items: string[], baseKey: string) => (
    <>
      {renderToken(`${baseKey}-open`, openbracket, "dark:text-slate-300 text-slate-700")}
      {items.map((item, index) => (
        <span key={`${baseKey}-${item}`}>
          {renderToken(
            `${baseKey}-item-${index}`,
            item,
            "dark:text-sky-300 text-sky-600 font-mono",
          )}
          {index < items.length - 1 &&
            renderToken(
              `${baseKey}-comma-${index}`,
              `${coma} `,
              "dark:text-slate-300 text-slate-700",
            )}
        </span>
      ))}
      {renderToken(`${baseKey}-close`, closedbracket, "dark:text-slate-300 text-slate-700")}
    </>
  );

  const renderObjectEntry = (
    label: string,
    items: string[],
    indent: string,
    baseKey: string,
    addTrailingComma = true,
  ) => (
    <>
      {renderToken(`${baseKey}-label`, label, `dark:text-teal-300 text-teal-600 font-mono ${indent}`)}
      {renderToken(`${baseKey}-colon`, `${colon} `, "dark:text-sky-600 text-slate-700")}
      {renderArray(items, baseKey)}
      {addTrailingComma &&
        renderToken(`${baseKey}-comma`, coma, "dark:text-slate-300 text-slate-700")}
      <br />
    </>
  );

  const renderSectionTitle = (title: string, baseKey: string) => (
    <>
      {renderToken(`${baseKey}-title`, title, "dark:text-teal-300 text-teal-600 font-mono pl-8")}
      {renderToken(`${baseKey}-colon`, `${colon} `, "dark:text-sky-600 text-slate-700")}
      {renderToken(`${baseKey}-open`, openbrace, "dark:text-slate-300 text-slate-700 font-mono")}
      <br />
    </>
  );

  return (
    <div className="pt-16">
      <h2 className="md:text-3xl text-2xl font-bold dark:text-stone-100 text-slate-800 pb-8">
        Tech Stack
      </h2>

      <motion.div
        className="overflow-hidden rounded-lg shadow-lg dark:bg-slate-800 bg-zinc-200/50 py-4 px-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        <div className="overflow-x-auto">
          <div className="whitespace-nowrap">
            {renderToken("variable", variable, "dark:text-slate-400 text-blue-500 font-normal font-mono")}
            {renderToken("namevariable", namevariable, "dark:text-sky-400 text-slate-600 font-normal font-mono")}
            {renderToken("equalsign", equalsign, "dark:text-sky-400 text-slate-600 font-mono")}
            {renderToken("root-open", openbrace, "dark:text-slate-300 text-slate-700 font-mono")}
            <br />

            {renderSectionTitle(backend.title, "backend")}
            {renderObjectEntry(backend.runtimeLabel, backend.runtime, "pl-16", "backend-runtime")}
            {renderObjectEntry(backend.frameworksLabel, backend.frameworks, "pl-16", "backend-frameworks")}
            {renderObjectEntry(backend.languagesLabel, backend.languages, "pl-16", "backend-languages", false)}
            {renderToken("backend-close", closedbrace, "dark:text-slate-300 text-slate-700 pl-8")}
            {renderToken("backend-comma", coma, "dark:text-slate-300 text-slate-700 pr-2")}
            <br />
            <br />

            {renderSectionTitle(frontend.title, "frontend")}
            {renderObjectEntry(frontend.frameworksLabel, frontend.frameworks, "pl-16", "frontend-frameworks")}
            {renderObjectEntry(frontend.stylingLabel, frontend.styling, "pl-16", "frontend-styling", false)}
            {renderToken("frontend-close", closedbrace, "dark:text-slate-300 text-slate-700 pl-8")}
            {renderToken("frontend-comma", coma, "dark:text-slate-300 text-slate-700 pr-2")}
            <br />
            <br />

            {renderToken("databases-title", databases.title, "dark:text-teal-300 text-teal-600 font-mono pl-8")}
            {renderToken("databases-colon", `${colon} `, "dark:text-sky-600 text-slate-700")}
            {renderArray(databases.items, "databases")}
            {renderToken("databases-comma", coma, "dark:text-slate-300 text-slate-700 pr-2")}
            <br />
            <br />

            {renderSectionTitle(devops.title, "devops")}
            {renderObjectEntry(devops.deploymentLabel, devops.deployment, "pl-16", "devops-deployment")}
            {renderObjectEntry(devops.containersLabel, devops.containers, "pl-16", "devops-containers", false)}
            {renderToken("devops-close", closedbrace, "dark:text-slate-300 text-slate-700 pl-8")}
            <br />

            {renderToken("root-close", closedbrace, "dark:text-slate-300 text-slate-700")}
            {renderToken("semicolon", ";", "dark:text-slate-300 text-slate-700")}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default LanguagesSection;
