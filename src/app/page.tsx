import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import UpcomingProjects from "@/components/UpcomingProjects";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <UpcomingProjects />
        <Certifications />
        <Achievements />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
