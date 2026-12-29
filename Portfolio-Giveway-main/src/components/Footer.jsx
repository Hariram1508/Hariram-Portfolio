import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#fe5617] text-white py-8">
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto text-center space-y-3">
        <p className="text-sm md:text-base font-medium">
          © {new Date().getFullYear()} Hariram N. All rights reserved.
        </p>
        <p className="text-sm md:text-base font-medium flex items-center justify-center gap-1.5">
          <span>Made with</span>
          <FaHeart className="text-white" size={14} aria-hidden="true" />
          <span>by</span>
          <a
            href="#home"
            className="underline font-bold hover:text-gray-100 transition-colors"
          >
            Hariram
          </a>
        </p>
        <div className="flex justify-center gap-5 pt-2">
          <a
            href="https://github.com/Hariram1508"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-neutral-900 transition-colors"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/hariram-hariram-024308296/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-neutral-900 transition-colors"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://www.instagram.com/raavanan__7/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-neutral-900 transition-colors"
          >
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
