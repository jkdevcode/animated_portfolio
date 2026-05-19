function Footer() {
  const currentYear = new Date().getFullYear(); // Obtiene el año actual

  return (
    <>
      <footer className="text-black dark:text-white font-medium text-center py-8">
        <p className="text-sm">
          © {currentYear} By Dario Zamora. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default Footer;
