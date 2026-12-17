import { Link } from "react-router-dom";
import {
  HeartPulse,
  ShieldCheck,
  Clock,
  Users,
  ArrowRight,
  Stethoscope,
  CalendarCheck,
  Star,
} from "lucide-react";

import SearchBar from "../components/SearchBar";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            <HeartPulse size={16} />
            YOUR HEALTH, OUR PRIORITY
          </span>

          <h1>
            Find the Right Doctor.
            <span> Get the Right Care.</span>
          </h1>

          <p>
            Discover experienced healthcare professionals near you.
            Find trusted doctors and take the next step towards better health.
          </p>

          <SearchBar />

          <div className="hero-trust">
            <span><ShieldCheck size={17} /> Trusted healthcare discovery</span>
            <span><Clock size={17} /> Easy appointment booking</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-illustration">
            <div className="hero-heart">
              <HeartPulse size={100} strokeWidth={1.4} />
            </div>

            <div className="floating-card floating-card-top">
              <ShieldCheck size={22} />
              <div>
                <strong>Quality Care</strong>
                <small>Start with confidence</small>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <CalendarCheck size={22} />
              <div>
                <strong>Easy Booking</strong>
                <small>Choose your appointment</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-heading">
          <span>WHY HEALLINK?</span>
          <h2>Healthcare made simpler</h2>
          <p>Everything you need to take a confident step towards better healthcare.</p>
        </div>

        <div className="benefits-grid">
          <article className="benefit-card">
            <div className="benefit-icon"><Stethoscope size={27} /></div>
            <h3>Find Specialists</h3>
            <p>Explore doctors across different medical specializations.</p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon"><CalendarCheck size={27} /></div>
            <h3>Easy Appointments</h3>
            <p>Choose a doctor and request an appointment conveniently.</p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon"><Star size={27} /></div>
            <h3>Patient Reviews</h3>
            <p>Read experiences shared by other patients.</p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon"><Users size={27} /></div>
            <h3>Patient Dashboard</h3>
            <p>Keep track of your appointment information in one place.</p>
          </article>
        </div>
      </section>

      {/* Call to Action */}
      <section className="home-cta">
        <div>
          <span>TAKE THE FIRST STEP</span>
          <h2>Your health journey starts here.</h2>
          <p>Explore doctors and find the care you are looking for.</p>
        </div>

        <Link to="/doctors" className="cta-button">
          Explore Doctors <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;