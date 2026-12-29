import { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const PROJECTS = [
  {
    title: "CarePulse Hospital Management",
    category: "Full Stack",
    description:
      "Full-stack healthcare platform with role-based JWT auth (Patient, Doctor, Admin), specialist search, appointment booking, and digital prescriptions.",
    tech: ["React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://hospital-management-system-pink-ten.vercel.app/",
    GithubUrl: "https://github.com/hariram-hariramn/CarePulse-Hospital-Management",
  },
  {
    title: "ShopSphere E-Commerce",
    category: "Next.js",
    description:
      "Responsive online storefront built with Next.js and TypeScript featuring product catalog cards, persistent cart, checkout flow, and MongoDB APIs.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://shopsphere-ecommerce-chi-teal.vercel.app/",
  },
  {
    title: "Vehicle Rental System",
    category: "Full Stack",
    description:
      "MERN vehicle rental app with search, type and price filters, date-range booking with automatic price calculation, double-booking check, and admin panel.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://vehicle-rental-system-zbvi.vercel.app/",
  },
  {
    title: "Library Management System",
    category: "Full Stack",
    description:
      "Role-based library management platform with JWT auth, searchable book catalog, borrow/return due-date tracking, and member/admin dashboards.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://library-management-peach-alpha.vercel.app/",
  },
  {
    title: "Student Attendance System",
    category: "Full Stack",
    description:
      "Attendance tracker with daily status marking, low-attendance (75%) alerts, date-range percentage analytics, and Excel CSV export.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://client-seven-mu-67.vercel.app/",
  },
  {
    title: "LifeFlow Blood Bank",
    category: "Full Stack",
    description:
      "Comprehensive blood bank management system with donor registration, blood inventory tracking, and request management.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://lifeflow-blood-bank-vert.vercel.app/",
  },
  {
    title: "Smart Restaurant Management",
    category: "Full Stack",
    description:
      "Full-stack restaurant web application with authentication, menu management, table booking, and food ordering workflows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://restaurant-management-sepia-one.vercel.app/",
  },
];

const FILTERS = ["All", "Full Stack", "Next.js"];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="project"
      className="bg-gray-50 dark:bg-neutral-900/50 py-20 transition-colors duration-300"
    >
      <div className="max-w-[90%] lg:max-w-[85%] mx-auto font-inter space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            My <span className="text-[#fe5617]">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            A selection of full-stack web applications I’ve built and deployed.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                activeFilter === filter
                  ? "bg-[#fe5617] text-white shadow-md shadow-[#fe5617]/25"
                  : "bg-[#F2EFE5] dark:bg-neutral-900 text-gray-700 dark:text-gray-300 hover:text-[#fe5617]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between bg-[#F2EFE5] dark:bg-neutral-900 border border-transparent dark:border-neutral-800 hover:border-[#fe5617]/60 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-extrabold text-gray-900 dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-[#fe5617]/15 text-[#fe5617]">
                    {project.category}
                  </span>
                </div>

                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/80 dark:bg-neutral-800 text-gray-700 dark:text-gray-200"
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
                  className="inline-flex items-center gap-2 bg-[#fe5617] text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#d44810] transition-colors"
                >
                  <span>Live Demo</span>
                  <FaExternalLinkAlt size={12} />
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
