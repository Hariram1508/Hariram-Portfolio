import { useEffect, useState } from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
  FaCheckCircle,
  FaExpandAlt,
} from "react-icons/fa";

const PROJECTS = [
  {
    title: "CarePulse Hospital Management",
    category: "MERN",
    tagColor: "text-[#ff8f66] bg-[#fe5617]/15 border-[#fe5617]/30",
    description:
      "Full-stack healthcare platform with role-based JWT auth (Patient, Doctor, Admin), specialist search, appointment booking, and digital prescriptions.",
    highlights: [
      "Role-based JWT authentication for Patient, Doctor, and Admin panels",
      "Specialist search & real-time appointment booking workflow",
      "Digital prescription generation and management",
    ],
    tech: ["React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://hospital-management-system-pink-ten.vercel.app/",
  },
  {
    title: "ShopSphere E-Commerce",
    category: "Next.js",
    tagColor: "text-violet-300 bg-violet-500/15 border-violet-400/30",
    description:
      "Responsive online storefront built with Next.js and TypeScript featuring product catalog cards, persistent cart, checkout flow, and MongoDB APIs.",
    highlights: [
      "Type-safe Next.js & TypeScript storefront architecture",
      "Responsive product catalog cards with persistent shopping cart",
      "End-to-end checkout flow backed by MongoDB API routes",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://shopsphere-ecommerce-chi-teal.vercel.app/",
  },
  {
    title: "Vehicle Rental System",
    category: "MERN",
    tagColor: "text-sky-300 bg-sky-500/15 border-sky-400/30",
    description:
      "MERN vehicle rental app with search, type and price filters, date-range booking with automatic price calculation, double-booking check, and admin panel.",
    highlights: [
      "Search, vehicle type, and price range filtering",
      "Automatic date-range price calculation & double-booking prevention",
      "Dedicated admin dashboard for fleet management",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://vehicle-rental-system-zbvi.vercel.app/",
  },
  {
    title: "Library Management System",
    category: "MERN",
    tagColor: "text-[#ff8f66] bg-[#fe5617]/15 border-[#fe5617]/30",
    description:
      "Role-based library management platform with JWT auth, searchable book catalog, borrow/return due-date tracking, and member/admin dashboards.",
    highlights: [
      "JWT-secured member and admin dashboards",
      "Searchable book catalog with availability tracking",
      "Borrow/return workflows with due-date monitoring",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://library-management-peach-alpha.vercel.app/",
  },
  {
    title: "Student Attendance System",
    category: "MERN",
    tagColor: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    description:
      "Attendance tracker with daily status marking, low-attendance (75%) alerts, date-range percentage analytics, and Excel CSV export.",
    highlights: [
      "Quick daily attendance status marking interface",
      "Automatic low-attendance alerts below 75% threshold",
      "Date-range percentage analytics with CSV/Excel export",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://client-seven-mu-67.vercel.app/",
  },
  {
    title: "LifeFlow Blood Bank",
    category: "MERN",
    tagColor: "text-rose-300 bg-rose-500/15 border-rose-400/30",
    description:
      "Comprehensive blood bank management system with donor registration, blood inventory tracking, and request management.",
    highlights: [
      "Streamlined donor registration and blood group directory",
      "Live blood inventory stock tracking",
      "Blood request submission and approval workflow",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://lifeflow-blood-bank-vert.vercel.app/",
  },
  {
    title: "Smart Restaurant Management",
    category: "MERN",
    tagColor: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    description:
      "Full-stack restaurant web application with authentication, menu management, table booking, and food ordering workflows.",
    highlights: [
      "User authentication and dynamic menu management",
      "Integrated table reservation flow",
      "Smooth online food ordering workflow",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://restaurant-management-sepia-one.vercel.app/",
  },
];

const FILTERS = ["All", "MERN", "Next.js"];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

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
            deployed live. Click any card for details.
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
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#fe5617]"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${project.tagColor}`}
                  >
                    {project.category}
                  </span>
                  <span className="text-gray-500 group-hover:text-[#ff8455] transition-colors">
                    <FaExpandAlt size={13} />
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white leading-snug group-hover:text-[#ff9b74] transition-colors">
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

              <div className="pt-6 flex items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#ff8455] hover:text-white transition-colors"
                >
                  <span>Live Demo</span>
                  <FaExternalLinkAlt size={11} />
                </a>

                <span className="text-xs font-semibold text-gray-500 group-hover:text-gray-300 transition-colors">
                  View Details →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="modal-pop w-full max-w-xl glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/15 bg-[#111114]/95 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span
                  className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${selectedProject.tagColor}`}
                >
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-black text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 transition-colors shrink-0"
              >
                <FaTimes size={16} />
              </button>
            </div>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* Key Highlights */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-gray-200"
                  >
                    <FaCheckCircle
                      className="text-[#fe5617] shrink-0 mt-0.5"
                      size={15}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((item) => (
                <span
                  key={item}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-100"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#fe5617] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(254,86,23,0.4)] hover:bg-[#ff6a2e] transition-colors"
              >
                <span>Open Live Demo</span>
                <FaExternalLinkAlt size={12} />
              </a>

              <a
                href="https://github.com/Hariram1508"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass-card glass-card-hover text-gray-100 px-5 py-2.5 rounded-xl text-sm font-bold"
              >
                <FaGithub size={15} />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Project;
