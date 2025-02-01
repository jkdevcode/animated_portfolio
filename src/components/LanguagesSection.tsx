import { motion } from "framer-motion";
import { LanguageMock } from "../mocks/mock-languages";

function LanguagesSection() {
  const {
    variable,
    namevariable,
    titlefrontend,
    onefrontendjs,
    twofrontendjs,
    onecss,
    twocss,
    titlebackend,
    onephp,
    php,
    css,
    js,
    onebackendjs,
    twobackendjs,
    titledatabases,
    onedatabase,
    twodatabase,
    titlemovil,
    onemovil,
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

  return (
    <div className="pt-16">
      <h2 className="md:text-3xl text-2xl font-bold dark:text-stone-100 text-slate-800 pb-8">
        Languages
      </h2>

      <motion.div
        className="overflow-hidden rounded-lg shadow-lg dark:bg-slate-800 bg-zinc-200/50 py-4 px-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }} // Para animar solo una vez cuando está en vista
        transition={{ staggerChildren: 0.15 }} // Retraso entre palabras
      >
        <div className="overflow-x-auto">
          <div className="whitespace-nowrap">
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-400 text-blue-500 font-normal font-mono"
            >
              {variable}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-400 text-slate-600 font-normal font-mono"
            >
              {namevariable}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-400 text-slate-600  font-mono"
            >
              {equalsign}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 font-mono"
            >
              {openbrace}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-8"
            >
              {titlefrontend}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-400 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 font-mono"
            >
              {openbrace}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-16"
            >
              {js}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {onefrontendjs}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {twofrontendjs}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300"
            >
              {coma}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-16"
            >
              {css}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {onecss}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {twocss}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 pr-2"
            >
              {coma}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pl-8"
            >
              {closedbrace}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-8"
            >
              {titlebackend}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 font-mono"
            >
              {openbrace}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-16"
            >
              {php}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600"
            >
              {onephp}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-16"
            >
              {js}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {onebackendjs}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {twobackendjs}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pl-8"
            >
              {closedbrace}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-8"
            >
              {titledatabases}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {onedatabase}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {twodatabase}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pr-2"
            >
              {coma}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-8"
            >
              {titlemovil}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 font-mono"
            >
              {openbrace}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-teal-300 text-teal-600 font-mono pl-16"
            >
              {js}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-600 text-slate-700 pr-2"
            >
              {colon}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300"
            >
              {openbracket}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-sky-300 text-sky-600 font-mono"
            >
              {onemovil}
            </motion.span>
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbracket}
            </motion.span>
            <br />

            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700 pl-8"
            >
              {closedbrace}
            </motion.span>
            <br />
            <motion.span
              variants={wordAnimation}
              className="dark:text-slate-300 text-slate-700"
            >
              {closedbrace}
            </motion.span>
            <br />

            {/* Similar wrapping for other segments */}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default LanguagesSection;
