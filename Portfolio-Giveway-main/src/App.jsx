import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Project from "./components/Project";
import Reveal from "./components/Reveal";
import ScrollProgress from "./components/ScrollProgress";

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-gray-100 overflow-x-clip">
      <ScrollProgress />

      {/* Ambient Background Dots & Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 bg-grid-dots opacity-70" />
      <div className="pointer-events-none fixed -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#fe5617]/25 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-32 w-[26rem] h-[26rem] rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="pointer-events-none fixed -bottom-32 left-1/4 w-[28rem] h-[28rem] rounded-full bg-sky-500/15 blur-[130px]" />

      <div className="relative z-10">
        <Header />
        <main>
          <Home />
          <Reveal>
            <About />
          </Reveal>
          <Reveal>
            <Project />
          </Reveal>
          <Reveal>
            <Contact />
          </Reveal>
        </main>
        <Footer />
      </div>

      <BackToTop />
    </div>
  );
};

export default App;
