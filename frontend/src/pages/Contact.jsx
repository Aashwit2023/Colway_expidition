import { useState } from "react";
import "../style.css";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin } from "lucide-react";
import { buildCloudinaryUrl, CLOUDINARY_ASSETS } from "../utils/cloudinary.js";
import { sendToWhatsApp } from "../utils/whatsapp";
import SEOHead, { ORGANIZATION_SCHEMA } from "../components/SEOHead.jsx";

export default function ContactUs() {
  const contactimg = buildCloudinaryUrl(CLOUDINARY_ASSETS.banners.contact, {
    width: 1920,
    quality: "auto",
    format: "auto",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    sendToWhatsApp("New Contact Message", [
      ["Name", formData.name],
      ["Email", formData.email],
      ["Subject", formData.subject],
      ["Message", formData.message],
    ]);
    toast.success("Opening WhatsApp... just press Send to share your message.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitting(false);
  };

  return (
    <div
      className="relative min-h-[calc(100vh-110px)] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${contactimg})` }}
    >
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative z-10 flex min-h-[calc(100vh-110px)] items-center justify-center px-4 py-10 md:py-14">
        <SEOHead
          title="Contact Colway Expedition — Manali Office, Email & WhatsApp"
          description="Contact Colway Expedition in Model Town, Manali, Himachal Pradesh (+91 85807 79179 / info.colwayexpedition@gmail.com) for Himalayan treks and peak expeditions."
          canonicalPath="/contact"
          schemas={[ORGANIZATION_SCHEMA]}
        />
        <div className="w-full max-w-[900px] bg-white rounded-2xl flex flex-col md:flex-row shadow-2xl overflow-hidden">
          {/* Left Section */}
          <div className="w-full md:w-[42%] p-6 md:p-10 bg-gray-50 flex flex-col justify-between">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1a365d] mb-4">Let&apos;s Talk</h2>

              <p className="text-sm md:text-base text-gray-600 mb-8 leading-relaxed">
                Planning a Himalayan trek, high-altitude peak expedition, or custom group adventure? Reach out to our team for route guidance and expedition support.
              </p>

              <div className="space-y-5 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-[#ff7a18] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <a
                      href="mailto:info.colwayexpedition@gmail.com"
                      className="text-gray-600 hover:text-[#ff7a18] break-all transition-colors"
                    >
                      info.colwayexpedition@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-[#ff7a18] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone / WhatsApp</h4>
                    <a
                      href="tel:+918580779179"
                      className="text-gray-600 hover:text-[#ff7a18] transition-colors"
                    >
                      +91 85807 79179
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#ff7a18] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Base Office</h4>
                    <p className="text-gray-600">Model Town, Manali, Himachal Pradesh 175131</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-semibold mb-3 text-sm text-gray-900">Connect With Us</h4>
              <a
                href="https://www.instagram.com/colwayhimalayanexpedition/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-pink-600 hover:text-pink-700 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4.5 h-4.5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
                  <circle cx="17.5" cy="6.5" r="1.5" />
                </svg>
                <span>@colwayhimalayanexpedition</span>
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full md:w-[58%] p-6 md:p-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:border-[#ff7a18] focus:ring-2 focus:ring-[#ff7a18]/20 outline-none text-sm md:text-base transition-all"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:border-[#ff7a18] focus:ring-2 focus:ring-[#ff7a18]/20 outline-none text-sm md:text-base transition-all"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:border-[#ff7a18] focus:ring-2 focus:ring-[#ff7a18]/20 outline-none text-sm md:text-base transition-all"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Tell us about the trek, dates, or questions you have..."
                value={formData.message}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:border-[#ff7a18] focus:ring-2 focus:ring-[#ff7a18]/20 outline-none text-sm md:text-base transition-all"
              />

              <button
                type="submit"
                disabled={submitting}
                className={`mt-2 p-3 rounded-lg text-white font-semibold transition text-sm md:text-base ${
                  submitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#ff7a18] hover:bg-[#e66a15] shadow-md hover:shadow-lg"
                }`}
              >
                {submitting ? "Opening WhatsApp..." : "Continue with WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
