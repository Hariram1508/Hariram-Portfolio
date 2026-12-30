import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNode,
  FaFigma,
  FaGraduationCap,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiNextdotjs,
  SiMongodb,
  SiRedux,
  SiCanva,
} from "react-icons/si";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "text-[#e34c26]" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-[#264de4]" },
      { name: "JavaScript", icon: FaJsSquare, color: "text-[#f7df1e]" },
      { name: "React.js", icon: FaReact, color: "text-[#61dbfb]" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-gray-900 dark:text-white" },
      { name: "Redux", icon: SiRedux, color: "text-[#764abc]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#38bdf8]" },
      { name: "Bootstrap", icon: SiBootstrap, color: "text-[#563d7c] dark:text-[#9c7cf4]" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: FaNode, color: "text-[#68a063]" },
      { name: "Express.js", icon: SiExpress, color: "text-gray-900 dark:text-white" },
      { name: "MongoDB", icon: SiMongodb, color: "text-[#47a248]" },
    ],
  },
  {
    title: "Design & Tools",
    skills: [
      { name: "Figma", icon: FaFigma, color: "text-[#F24E1E]" },
      { name: "Canva", icon: SiCanva, color: "text-[#00d1b2]" },
    ],
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-white dark:bg-neutral-950 py-20 transition-colors duration-300"
    >
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto font-inter space-y-14">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#fe5617]">
            About Me
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            I am{" "}
            <span className="font-bold text-gray-900 dark:text-white">
              Hariram N
            </span>
            , a passionate Computer Science and Engineering graduate (2022–2026)
            and Full Stack Developer who grows by building real-world web and
            mobile applications. I enjoy solving problems, creating meaningful
            digital solutions, and continuously sharpening my skills across
            frontend interfaces and backend APIs with a strong focus on
            usability and performance.
          </p>
        </div>

        {/* Education Highlight */}
        <div className="max-w-2xl mx-auto bg-[#F2EFE5] dark:bg-neutral-900 border border-transparent dark:border-neutral-800 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
          <div className="p-3 rounded-xl bg-[#fe5617]/15 text-[#fe5617] shrink-0">
            <FaGraduationCap size={26} />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
             B.E.Computer Science and Engineering  
            </h3>
            <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
             Jaya Engineering College  CGPA: 8.5
            </h3>
            <p className="text-sm md:text-base font-semibold text-[#fe5617] mt-0.5">
              2022 – 2026 
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Focused on full-stack web development, REST APIs, database design,
              and modern JavaScript frameworks.
            </p>
          </div>
        </div>

        {/* Categorized Skills */}
        <div className="space-y-10">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white">
            My <span className="text-[#fe5617]">Skills</span>
          </h3>

          <div className="space-y-8">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-center">
                  {group.title}
                </h4>
                <div className="flex flex-wrap justify-center gap-4">
                  {group.skills.map(({ name, icon: Icon, color }) => (
                    <div
                      key={name}
                      className="w-28 sm:w-32 flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-[#F2EFE5] dark:bg-neutral-900 border border-transparent dark:border-neutral-800 hover:border-[#fe5617]/60 hover:-translate-y-1 transition-all duration-200 shadow-sm"
                    >
                      <Icon size={36} className={color} />
                      <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
