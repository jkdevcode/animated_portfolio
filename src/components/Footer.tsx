import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear(); // Obtiene el año actual

  return (
    <>
      <footer className="text-black dark:text-white text-center py-8">
        <p className="text-sm">
          © {currentYear} By Dario Zamora. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}

export default Footer;
