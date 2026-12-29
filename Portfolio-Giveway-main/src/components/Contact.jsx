import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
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
    <section
      id="contact"
      className="bg-white dark:bg-neutral-950 py-20 transition-colors duration-300"
    >
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto font-inter space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#fe5617]">
            Get in Touch
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg max-w-xl mx-auto">
            Have a project idea, job opportunity, or just want to say hi? Feel
            free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="bg-[#F2EFE5] dark:bg-neutral-900 border border-transparent dark:border-neutral-800 rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Contact Information
            </h3>

            <div className="space-y-4 text-base md:text-lg font-medium text-gray-800 dark:text-gray-200">
              <div className="flex items-center gap-3">
                <FaLocationDot className="text-[#fe5617] shrink-0" size={20} />
                <span>Cuddalore, Tamil Nadu</span>
              </div>
              <a
                href="tel:9025489048"
                className="flex items-center gap-3 hover:text-[#fe5617] transition-colors"
              >
                <FaPhoneAlt className="text-[#fe5617] shrink-0" size={18} />
                <span>9025489048</span>
              </a>
              <a
                href="mailto:hariaramhariaram@gmail.com"
                className="flex items-center gap-3 hover:text-[#fe5617] transition-colors break-all"
              >
                <FaEnvelope className="text-[#fe5617] shrink-0" size={19} />
                <span>hariramhariramn2004@gmail.com</span>
              </a>
            </div>

            <div className="pt-4 border-t border-gray-300/60 dark:border-neutral-700 space-y-3">
              <h4 className="text-base font-bold text-gray-900 dark:text-white">
                Follow on
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Hariram1508"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
                >
                  <FaGithub size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/hariram-hariram-024308296/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
                >
                  <FaLinkedin size={24} />
                </a>
                <a
                  href="https://www.instagram.com/raavanan__7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:text-[#fe5617] dark:hover:text-[#fe5617] transition-colors"
                >
                  <FaInstagram size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 w-full bg-[#F2EFE5] dark:bg-neutral-900 border border-transparent dark:border-neutral-800 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-[#fe5617]">Send a Message</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#fe5617]"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#fe5617]"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#fe5617]"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#fe5617] text-white py-3 rounded-xl font-bold hover:bg-[#d44810] disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
            {status.type === "success" && (
              <p className="text-green-600 dark:text-green-400 text-sm font-semibold text-center">
                {status.message}
              </p>
            )}
            {status.type === "error" && (
              <p className="text-red-600 dark:text-red-400 text-sm font-semibold text-center">
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
