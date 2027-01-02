import { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const PROJECTS = [
  {
    title: "CarePulse Hospital Management",
    category: "MERN",
    tagColor: "text-[#ff8f66] bg-[#fe5617]/15 border-[#fe5617]/30",
    description:
      "Full-stack healthcare platform with role-based JWT auth (Patient, Doctor, Admin), specialist search, appointment booking, and digital prescriptions.",
    tech: ["React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://hospital-management-system-pink-ten.vercel.app/",
  },
  {
    title: "ShopSphere E-Commerce",
    category: "Next.js",
    tagColor: "text-violet-300 bg-violet-500/15 border-violet-400/30",
    description:
      "Responsive online storefront built with Next.js and TypeScript featuring product catalog cards, persistent cart, checkout flow, and MongoDB APIs.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://shopsphere-ecommerce-chi-teal.vercel.app/",
  },
  {
    title: "Vehicle Rental System",
    category: "MERN",
    tagColor: "text-sky-300 bg-sky-500/15 border-sky-400/30",
    description:
      "MERN vehicle rental app with search, type and price filters, date-range booking with automatic price calculation, double-booking check, and admin panel.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://vehicle-rental-system-zbvi.vercel.app/",
  },
  {
    title: "Library Management System",
    category: "MERN",
    tagColor: "text-[#ff8f66] bg-[#fe5617]/15 border-[#fe5617]/30",
    description:
      "Role-based library management platform with JWT auth, searchable book catalog, borrow/return due-date tracking, and member/admin dashboards.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://library-management-peach-alpha.vercel.app/",
  },
  {
    title: "Student Attendance System",
    category: "MERN",
    tagColor: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    description:
      "Attendance tracker with daily status marking, low-attendance (75%) alerts, date-range percentage analytics, and Excel CSV export.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://client-seven-mu-67.vercel.app/",
  },
  {
    title: "LifeFlow Blood Bank",
    category: "MERN",
    tagColor: "text-rose-300 bg-rose-500/15 border-rose-400/30",
    description:
      "Comprehensive blood bank management system with donor registration, blood inventory tracking, and request management.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://lifeflow-blood-bank-vert.vercel.app/",
  },
  {
    title: "Smart Restaurant Management",
    category: "MERN",
    tagColor: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    description:
      "Full-stack restaurant web application with authentication, menu management, table booking, and food ordering workflows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://restaurant-management-sepia-one.vercel.app/",
  },
];

const FILTERS = ["All", "MERN", "Next.js"];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="project" className="py-16 md:py-20">
      <div className="max-w-[92%] lg:max-w-[85%] mx-auto font-inter space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="glass-card inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-violet-300">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-[#fe5617] via-orange-300 to-violet-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            A curated collection of full-stack web applications I’ve built and
            deployed live.
          </p>
        </div>

        {/* Glass Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeFilter === filter
                  ? "bg-[#fe5617] text-white shadow-[0_0_22px_rgba(254,86,23,0.45)]"
                  : "glass-card text-gray-300 hover:text-white hover:border-white/25"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Glass Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${project.tagColor}`}
                  >
                    {project.category}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="text-gray-400 hover:text-[#ff8455] transition-colors"
                  >
                    <FaExternalLinkAlt size={13} />
                  </a>
                </div>

                <h3 className="text-xl font-extrabold text-white leading-snug">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.08] text-gray-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#ff8455] hover:text-white transition-colors"
                >
                  <span>View Live Demo</span>
                  <FaExternalLinkAlt size={11} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
