import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollProgressBar } from "~/components/layout/ScrollProgressBar";
import { Navbar } from "~/components/layout/Navbar";
import { BackToTop } from "~/components/layout/BackToTop";
import { Footer } from "~/components/layout/Footer";
import { Loader } from "~/components/ui/Loader";
import { Hero } from "~/components/sections/Hero";
import { About } from "~/components/sections/About";
import { Experience } from "~/components/sections/Experience";
import { Skills } from "~/components/sections/Skills";
import { Projects } from "~/components/sections/Projects";
import { Achievements } from "~/components/sections/Achievements";
import { Certifications } from "~/components/sections/Certifications";
import { GitHubStats } from "~/components/sections/GitHubStats";
import { EducationTimeline } from "~/components/sections/EducationTimeline";
import { Contact } from "~/components/sections/Contact";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <ScrollProgressBar />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <GitHubStats />
        <EducationTimeline />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
