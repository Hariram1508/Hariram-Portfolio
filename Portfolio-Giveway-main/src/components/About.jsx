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
    accent: "text-[#ff8455]",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "text-[#e34c26]" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-[#3b82f6]" },
      { name: "JavaScript", icon: FaJsSquare, color: "text-[#facc15]" },
      { name: "React.js", icon: FaReact, color: "text-[#61dbfb]" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Redux", icon: SiRedux, color: "text-[#a855f7]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#38bdf8]" },
      { name: "Bootstrap", icon: SiBootstrap, color: "text-[#9c7cf4]" },
    ],
  },
  {
    title: "Backend & Database",
    accent: "text-violet-400",
    skills: [
      { name: "Node.js", icon: FaNode, color: "text-[#68a063]" },
      { name: "Express.js", icon: SiExpress, color: "text-white" },
      { name: "MongoDB", icon: SiMongodb, color: "text-[#4ade80]" },
    ],
  },
  {
    title: "Design & Tools",
    accent: "text-sky-400",
    skills: [
      { name: "Figma", icon: FaFigma, color: "text-[#F24E1E]" },
      { name: "Canva", icon: SiCanva, color: "text-[#00d1b2]" },
    ],
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="max-w-[92%] lg:max-w-[85%] mx-auto font-inter space-y-10">
        {/* Heading */}
        <div className="text-center space-y-3">
          <span className="glass-card inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#ff8455]">
            About Me
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Turning Ideas into{" "}
            <span className="bg-gradient-to-r from-[#fe5617] to-amber-300 bg-clip-text text-transparent">
              Full-Stack Reality
            </span>
          </h2>
        </div>

        {/* Bio + Education Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Hey, I’m Hariram N
            </h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              A passionate Computer Science and Engineering graduate (2022–2026)
              and Full Stack Developer who grows by building real-world web and
              mobile applications. I enjoy solving problems, crafting sleek user
              interfaces, and engineering scalable backend APIs with a strong
              focus on usability and performance.
            </p>
          </div>

          <div className="md:col-span-5 glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="p-3 rounded-2xl bg-[#fe5617]/20 text-[#ff8455] border border-[#fe5617]/30">
                <FaGraduationCap size={24} />
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-gray-200">
                2022 – 2026
              </span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-white">
                B.E. Computer Science & Engineering
              </h3>
              <p className="text-sm font-medium text-gray-300">
                Jaya Engineering College
              </p>
              <span className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full bg-[#fe5617]/15 text-[#ff8455] border border-[#fe5617]/30">
                CGPA: 8.5
              </span>
            </div>
          </div>
        </div>

        {/* Skills Glass Panels */}
        <div className="space-y-5">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-white">
            Tech <span className="text-[#ff8455]">Stack</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.title}
                className={`glass-card glass-card-hover rounded-3xl p-6 space-y-5 ${
                  idx === 0 ? "lg:col-span-6" : "lg:col-span-3"
                }`}
              >
                <h4
                  className={`text-xs font-bold uppercase tracking-widest ${group.accent}`}
                >
                  {group.title}
                </h4>

                <div
                  className={`grid gap-3 ${
                    idx === 0 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
                  }`}
                >
                  {group.skills.map(({ name, icon: Icon, color }) => (
                    <div
                      key={name}
                      className={`rounded-2xl bg-white/[0.04] border border-white/[0.08] p-3 flex items-center gap-3 hover:bg-white/[0.08] transition-colors ${
                        idx === 0 ? "flex-col justify-center text-center py-4" : ""
                      }`}
                    >
                      <Icon size={idx === 0 ? 28 : 22} className={color} />
                      <span className="text-xs sm:text-sm font-semibold text-gray-200">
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
