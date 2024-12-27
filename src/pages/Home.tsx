// import React from 'react'
import NavbarSection from "../components/Navbar";
import '../index.css';

function Home() {
  return (
    <>
      <main className="dark text-foreground bg-background min-h-screen">
        <NavbarSection />
      <h1 className="text-white text-3xl text-center">Hello home</h1>
      </main>
    </>
  );
}

export default Home;
