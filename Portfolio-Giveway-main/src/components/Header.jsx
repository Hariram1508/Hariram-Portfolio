import { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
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
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="max-w-[95%] lg:max-w-[85%] mx-auto glass-card rounded-2xl px-5 py-3 flex items-center justify-between font-inter shadow-lg shadow-black/20">
        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          offset={-90}
          onClick={closeMenu}
          className="cursor-pointer"
        >
          <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight hover:text-[#ff8455] transition-colors">
            Hariram<span className="text-[#fe5617]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-90}
                  spy={true}
                  activeClass="text-[#ff8455]"
                  className="cursor-pointer text-gray-300 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-3">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-90}
            className="hidden sm:inline-flex cursor-pointer bg-[#fe5617] text-white text-xs md:text-sm font-bold px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(254,86,23,0.4)] hover:bg-[#ff6a2e] transition-all"
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="lg:hidden text-[#ff8455] p-1"
          >
            {isMenuOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav className="lg:hidden max-w-[95%] mx-auto mt-2 glass-card rounded-2xl px-6 py-5 space-y-5 shadow-2xl shadow-black/40">
          <ul className="flex flex-col gap-4 text-base font-semibold">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-90}
                  onClick={closeMenu}
                  className="block cursor-pointer text-gray-200 hover:text-[#ff8455] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex justify-center gap-5 pt-3 border-t border-white/10">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-xl bg-white/5 text-gray-200 hover:text-[#ff8455] transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
