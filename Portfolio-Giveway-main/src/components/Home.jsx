import Typewriter from "typewriter-effect";
import { FaPhoneAlt, FaEnvelope, FaDownload, FaArrowRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-scroll";

const Home = () => {
  return (
    <section
      id="home"
      className="bg-white dark:bg-neutral-950 min-h-[calc(100vh-68px)] flex items-center transition-colors duration-300"
    >
      <div className="max-w-[90%] lg:max-w-[85%] mx-auto py-12 md:py-16 font-inter grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Section */}
        <div className="order-2 md:order-1 flex flex-col items-center md:items-start space-y-6 text-center md:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#fe5617]/10 text-[#fe5617] text-sm font-semibold">
            Available for Full Stack Opportunities
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            I’m <span className="text-[#fe5617]">Hariram N</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-gray-800 dark:text-gray-200">
            <span className="text-[#fe5617]">I’m a</span>
            <Typewriter
              options={{
                strings: ["Full Stack Developer.", "Coder.", "Problem Solver."],
                autoStart: true,
                loop: true,
                delay: 55,
                deleteSpeed: 30,
              }}
            />
          </h2>

          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
            A passionate Full Stack Developer dedicated to building fast,
            user-friendly web applications. I thrive on learning new
            technologies and sharing knowledge as a tutor and content creator.
          </p>

          {/* Contact Details */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-4 text-sm md:text-base font-medium text-gray-700 dark:text-gray-300">
            <div className="flex items-center justify-center gap-2">
              <FaLocationDot className="text-[#fe5617]" size={16} />
              <span>Chennai,India</span>
            </div>
            <a
              href="tel:9025489048"
              className="flex items-center justify-center gap-2 hover:text-[#fe5617] transition-colors"
            >
              <FaPhoneAlt className="text-[#fe5617]" size={15} />
              <span>9025489048</span>
            </a>
            <a
              href="mailto:hariaramhariaram@gmail.com"
              className="flex items-center justify-center gap-2 hover:text-[#fe5617] transition-colors"
            >
              <FaEnvelope className="text-[#fe5617]" size={16} />
              <span>hariramhariramn2004@gmail.com</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="https://drive.google.com/drive/u/0/folders/1tfcCifv5hQqDBVKuHZC0DM3LL6M-dOEi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#fe5617] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#fe5617]/25 hover:bg-[#d44810] transition-all"
            >
              <FaDownload size={15} />
              <span>Download CV</span>
            </a>

            <Link
              to="project"
              smooth={true}
              duration={500}
              offset={-70}
              className="inline-flex items-center gap-2 cursor-pointer border-2 border-gray-200 dark:border-neutral-700 text-gray-900 dark:text-gray-100 px-6 py-2.5 rounded-2xl font-bold hover:border-[#fe5617] hover:text-[#fe5617] dark:hover:border-[#fe5617] dark:hover:text-[#fe5617] transition-all"
            >
              <span>View Projects</span>
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative w-[78%] sm:w-[65%] md:w-[85%] max-w-md">
            <div className="absolute -inset-3 rounded-[54px] bg-[#fe5617]/15 blur-xl" />
            <img
              className="relative w-full aspect-square object-cover rounded-[44px] border-4 border-[#F2EFE5] dark:border-neutral-800 shadow-2xl"
              src="/profile.jpeg"
              alt="Hariram N portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
