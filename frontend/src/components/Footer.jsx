import { Link } from "react-router-dom";
import { Mountain } from "lucide-react";
import footerMountain from "../assets/footer-mountain.jpg";

const INSTAGRAM_URL = "https://www.instagram.com/colwayhimalayanexpedition/";

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={`${className} fill-current`}
    aria-hidden="true"
  >
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
    <circle cx="17.5" cy="6.5" r="1.5" />
  </svg>
);

const quickLinks = [
  { to: "/about", label: "About Us" },
  { to: "/trekking", label: "Trekking" },
  { to: "/expeditions", label: "Expeditions" },
  { to: "/villages", label: "Villages" },
  { to: "/blog", label: "Trekking Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/#faq", label: "FAQ" },
  { to: "/cancellation-policy", label: "Cancellation Policy" },
];

const knowledgeLinks = [
  { to: "/blog/complete-beginners-guide-to-himalayan-trekking", label: "Beginner's Guide to Trekking" },
  { to: "/blog/how-to-choose-the-right-trek-by-fitness-and-experience", label: "How to Choose the Right Trek" },
  { to: "/blog/ultimate-himalayan-trekking-packing-checklist", label: "Himalayan Packing Checklist" },
  { to: "/blog/how-to-prepare-physically-for-a-multi-day-trek", label: "Physical Fitness Preparation" },
  { to: "/blog/understanding-altitude-sickness-and-mountain-safety", label: "Altitude & Mountain Safety" },
  { to: "/blog/best-time-to-go-trekking-in-himalayas-seasonal-guide", label: "Seasonal Trekking Calendar" },
];

export default function Footer() {
  return (
    <footer className="footer" style={{ "--footer-mountain": `url(${footerMountain})` }}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>
              Colway Expedition
              <Mountain size={24} aria-hidden="true" />
            </h3>
            <p>Creating extraordinary travel experiences since 2025.</p>
            <p>Model town, Manali</p>
            <p>Himachal Pradesh, 175131</p>
            <div className="footer-socials">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Trekking Knowledge Hub</h4>
            <ul>
              {knowledgeLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>
              <a
                href="mailto:info.colwayexpedition@gmail.com"
                className="hover:text-[#ffd700] transition-colors break-all"
              >
                info.colwayexpedition@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+918580779179" className="hover:text-[#ffd700] transition-colors">
                +91 85807 79179
              </a>
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors duration-300"
            >
              <InstagramIcon />
              Follow us on Instagram
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Colway Expeditions. All rights reserved.</p>
          <p>Made with &hearts; in Manali, Himachal Pradesh</p>
        </div>
      </div>

      <span className="footer-wordmark" aria-hidden="true">
        Expeditions
      </span>
    </footer>
  );
}
