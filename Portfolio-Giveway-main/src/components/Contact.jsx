import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessKey = import.meta.env.VITE_WEB3_FORM_API;

    if (!accessKey) {
      setStatus({
        type: "error",
        message: "Contact form is not configured yet. Please email directly.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          ...formData,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I’ll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Failed to send message. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="max-w-[92%] lg:max-w-[85%] mx-auto font-inter grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Glass Contact Info Card */}
        <div className="md:col-span-5 glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#ff8455]">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Let’s build something{" "}
              <span className="bg-gradient-to-r from-[#fe5617] to-amber-300 bg-clip-text text-transparent">
                extraordinary.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Open to full-stack developer roles, freelance projects, and
              collaborations. Drop a message anytime.
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base font-medium text-gray-200">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-[#ff8455]">
                <FaLocationDot size={16} />
              </span>
              <span>Cuddalore, Tamil Nadu</span>
            </div>
            <a
              href="tel:9025489048"
              className="flex items-center gap-3 hover:text-[#ff8455] transition-colors"
            >
              <span className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-[#ff8455]">
                <FaPhoneAlt size={14} />
              </span>
              <span>9025489048</span>
            </a>
            <a
              href="mailto:hariaramhariaram@gmail.com"
              className="flex items-center gap-3 hover:text-[#ff8455] transition-colors break-all"
            >
              <span className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-[#ff8455]">
                <FaEnvelope size={15} />
              </span>
              <span>hariaramhariaram@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            <a
              href="https://github.com/Hariram1508"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/hariram-hariram-024308296/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/raavanan__7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-200 hover:bg-[#fe5617] hover:border-[#fe5617] hover:text-white transition-colors"
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Glass Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-5"
        >
          <h3 className="text-2xl font-extrabold text-white">
            Send a <span className="text-[#ff8455]">Message</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-white/10 bg-white/[0.05] text-white placeholder-gray-500 rounded-2xl p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#fe5617] focus:border-transparent"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border border-white/10 bg-white/[0.05] text-white placeholder-gray-500 rounded-2xl p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#fe5617] focus:border-transparent"
            />
          </div>

          <textarea
            name="message"
            placeholder="Tell me about your project or opportunity..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="border border-white/10 bg-white/[0.05] text-white placeholder-gray-500 rounded-2xl p-3.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#fe5617] focus:border-transparent"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 bg-[#fe5617] text-white py-3.5 rounded-2xl font-bold text-sm shadow-[0_0_24px_rgba(254,86,23,0.4)] hover:bg-[#ff6a2e] disabled:opacity-50 transition-all"
          >
            <FaPaperPlane size={14} />
            <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
          </button>

          {status.type === "success" && (
            <p className="text-emerald-400 text-sm font-semibold text-center">
              {status.message}
            </p>
          )}
          {status.type === "error" && (
            <p className="text-rose-400 text-sm font-semibold text-center">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
