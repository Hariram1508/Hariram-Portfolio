import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="pb-8 pt-4 px-4">
      <div className="max-w-[95%] lg:max-w-[85%] mx-auto glass-card rounded-3xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-sm font-bold text-white">
            © {new Date().getFullYear()} Hariram N. All rights reserved.
          </p>
          <p className="text-xs sm:text-sm text-gray-400 flex items-center justify-center sm:justify-start gap-1.5">
            <span>Crafted with</span>
            <FaHeart className="text-[#fe5617]" size={12} aria-hidden="true" />
            <span>by</span>
            <a
              href="#home"
              className="text-[#ff8455] font-semibold hover:underline"
            >
              Hariram
            </a>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Hariram1508"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/hariram-hariram-024308296/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://www.instagram.com/raavanan__7/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
          >
            <FaInstagram size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
