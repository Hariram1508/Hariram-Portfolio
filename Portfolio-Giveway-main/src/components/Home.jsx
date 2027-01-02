import Typewriter from "typewriter-effect";
import { FaPhoneAlt, FaEnvelope, FaDownload, FaArrowRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-scroll";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-88px)] flex items-center py-12 md:py-16"
    >
      <div className="max-w-[92%] lg:max-w-[85%] mx-auto font-inter grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Section */}
        <div className="order-2 md:order-1 flex flex-col items-center md:items-start space-y-6 text-center md:text-left">
          <span className="glass-card inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#ff9369]">
            <span className="w-2 h-2 rounded-full bg-[#fe5617] animate-pulse" />
            Full Stack Developer • CSE 2022–2026
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Building{" "}
            <span className="bg-gradient-to-r from-[#fe5617] via-[#ff8a4c] to-amber-300 bg-clip-text text-transparent">
              Digital Products
            </span>{" "}
            That Scale
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 text-gray-200 min-h-[2rem]">
            <span className="text-gray-400">I’m Hariram N —</span>
            <span className="text-[#ff8455]">
              <Typewriter
                options={{
                  strings: ["Developer.", "Coder.", "Problem Solver."],
                  autoStart: true,
                  loop: true,
                  delay: 55,
                  deleteSpeed: 30,
                }}
              />
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-gray-400 leading-relaxed max-w-xl">
            Crafting sleek React & Next.js interfaces backed by reliable Node.js,
            Express, and MongoDB APIs. Focused on performance, clean UX, and
            real-world impact.
          </p>

          {/* Glass Contact Pills */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 text-xs sm:text-sm font-medium text-gray-300">
            <span className="glass-card inline-flex items-center gap-2 px-3.5 py-2 rounded-xl">
              <FaLocationDot className="text-[#fe5617]" size={14} />
              Chennai, India
            </span>
            <a
              href="tel:9025489048"
              className="glass-card inline-flex items-center gap-2 px-3.5 py-2 rounded-xl hover:border-[#fe5617]/50 transition-colors"
            >
              <FaPhoneAlt className="text-[#fe5617]" size={13} />
              9025489048
            </a>
            <a
              href="mailto:hariaramhariaram@gmail.com"
              className="glass-card inline-flex items-center gap-2 px-3.5 py-2 rounded-xl hover:border-[#fe5617]/50 transition-colors break-all"
            >
              <FaEnvelope className="text-[#fe5617]" size={14} />
              hariaramhariaram@gmail.com
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <Link
              to="project"
              smooth={true}
              duration={500}
              offset={-90}
              className="inline-flex items-center gap-2 cursor-pointer bg-[#fe5617] text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-[0_0_28px_rgba(254,86,23,0.45)] hover:bg-[#ff6a2e] transition-all"
            >
              <span>Explore Projects</span>
              <FaArrowRight size={13} />
            </Link>

            <a
              href="https://drive.google.com/drive/u/0/folders/1tfcCifv5hQqDBVKuHZC0DM3LL6M-dOEi"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover inline-flex items-center gap-2 text-white px-6 py-3 rounded-2xl text-sm font-bold"
            >
              <FaDownload size={13} />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Section: Glass Framed Portrait */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative w-[78%] sm:w-[62%] md:w-[86%] max-w-md">
            <div className="absolute -inset-4 rounded-[44px] bg-gradient-to-tr from-[#fe5617]/40 via-violet-500/30 to-sky-400/20 blur-2xl" />
            <div className="relative glass-card rounded-[38px] p-3">
              <img
                className="w-full aspect-square object-cover rounded-[28px]"
                src="/profile.jpeg"
                alt="Hariram N portrait"
              />
              {/* Floating mini glass stat */}
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-4 py-2.5 shadow-xl">
                <div className="text-lg font-black text-white">7+</div>
                <div className="text-[11px] font-semibold text-gray-300">
                  Live Projects
                </div>
              </div>
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-2.5 shadow-xl">
                <div className="text-sm font-black text-[#ff8455]">MERN</div>
                <div className="text-[11px] font-semibold text-gray-300">
                  & Next.js
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
