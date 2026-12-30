import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaMoon, FaSun } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link } from "react-scroll";

const NAV_ITEMS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "project", label: "Projects" },
  { to: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    href: "https://github.com/Hariram1508",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/hariram-hariram-024308296/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://www.instagram.com/raavanan__7/",
    label: "Instagram",
    icon: FaInstagram,
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-neutral-950/85 backdrop-blur-md border-b border-gray-100 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-[90%] lg:max-w-[85%] mx-auto py-3 flex items-center justify-between font-inter">
        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          offset={-70}
          onClick={closeMenu}
          className="cursor-pointer"
        >
          <span className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors">
            Hariram N<span className="text-[#fe5617]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block bg-[#F2EFE5] dark:bg-neutral-900 px-6 py-2.5 rounded-2xl border border-transparent dark:border-neutral-800">
          <ul className="flex items-center gap-6 text-[14px] font-semibold">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  spy={true}
                  activeClass="text-[#fe5617]"
                  className="cursor-pointer text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls: Social + Theme Toggle + Hamburger */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-xl bg-[#F2EFE5] dark:bg-neutral-900 text-gray-800 dark:text-yellow-400 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
          >
            {isDark ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="lg:hidden text-[#fe5617] p-1"
          >
            {isMenuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-[#F2EFE5] dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 px-6 py-5 space-y-5">
          <ul className="flex flex-col gap-4 text-base font-semibold">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  onClick={closeMenu}
                  className="block cursor-pointer text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex justify-center gap-6 pt-2 border-t border-gray-300/60 dark:border-neutral-700">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
