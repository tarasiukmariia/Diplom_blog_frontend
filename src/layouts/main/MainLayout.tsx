import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgressBar from "../../components/ScrollProgressBar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-surface text-text transition-colors duration-500 dark:bg-surface-dark dark:text-text-light">
      <ScrollProgressBar />
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-12 pt-0 sm:px-6 sm:pb-16 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
