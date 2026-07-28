import Hero from "@/components/Hero";
import Sidebar from "@/components/Sidebar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Blog from "@/components/Blog";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Leadership from "@/components/Leadership";
import GithubStats from "@/components/GithubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-12">
        <Sidebar />

        <div className="min-w-0">
          <About />
          <Projects />
          <Blog />
          <Skills />
          <Certifications />
          <Leadership />
          <GithubStats />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  );
}
