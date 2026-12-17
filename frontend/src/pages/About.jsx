
import {
  HeartPulse,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Stethoscope,
} from "lucide-react";

function About() {
  return (
    <main className="about-page">
      <section className="page-banner">
        <span>GET TO KNOW US</span>
        <h1>About HealLink</h1>
        <p>
          Making healthcare discovery simpler, more accessible,
          and more convenient for everyone.
        </p>
      </section>

      <section className="about-content">
        <div className="about-intro">
          <div className="about-icon">
            <HeartPulse size={48} />
          </div>

          <div>
            <span className="section-label">WHO WE ARE</span>
            <h2>Connecting people with the right healthcare professionals.</h2>
            <p>
              HealLink is a doctor discovery and appointment booking
              platform designed to help patients explore medical
              professionals, compare their details, and request appointments
              conveniently.
            </p>
            <p>
              Our goal is to make the process of finding healthcare
              professionals easier through a simple and accessible
              digital experience.
            </p>
          </div>
        </div>

        <div className="about-values">
          <article className="value-card">
            <Target size={30} />
            <h3>Our Mission</h3>
            <p>
              To simplify doctor discovery and help patients make
              informed healthcare choices.
            </p>
          </article>

          <article className="value-card">
            <Eye size={30} />
            <h3>Our Vision</h3>
            <p>
              To create a convenient digital healthcare discovery
              experience for communities.
            </p>
          </article>

          <article className="value-card">
            <ShieldCheck size={30} />
            <h3>Our Commitment</h3>
            <p>
              To provide a clear, user-friendly platform with accessible
              doctor information and patient feedback.
            </p>
          </article>
        </div>

        <div className="about-highlight">
          <h2>Healthcare discovery, made easier.</h2>
          <div className="highlight-items">
            <span><Stethoscope size={20} /> Doctor discovery</span>
            <span><Users size={20} /> Patient-focused experience</span>
            <span><HeartPulse size={20} /> Connected healthcare</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
