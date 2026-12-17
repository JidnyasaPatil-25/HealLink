import { Link } from "react-router-dom";
import { HeartPulse, MapPin, Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <HeartPulse size={25} />
            <span>Heal<span className="logo-highlight">Link</span></span>
          </Link>

          <p>
            Connecting patients with trusted healthcare professionals.
            Your health deserves the right care.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/doctors">Find Doctors</Link>
          <Link to="/reviews">Patient Reviews</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-column">
          <h3>Contact Information</h3>
          <p><MapPin size={16} /> Pune, Maharashtra, India</p>
          <p><Mail size={16} /> support@heallink.example</p>
          <p><Phone size={16} /> Contact through our website</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} HealLink. All rights reserved.</p>
        <p>Designed to make healthcare more accessible.</p>
      </div>
    </footer>
  );
}

export default Footer;