import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Revealed by the scene once the display has finished its full-bleed
            zoom. The scene drives opacity/transform every frame so scrolling
            back up reverses the dissolve smoothly. */}
        <div className="page-content">
          <About />
          <Projects />
          <Footer />
        </div>
      </main>
    </>
  );
}
