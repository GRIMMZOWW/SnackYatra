import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero.png";
import "./About.css";

function About() {
  return (
    <main className="about">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-img">
          <img src={heroImg} alt="Snackyatra" />
          <div className="about-hero-overlay" />
        </div>
        <div className="container about-hero-content">
          <p className="about-label">OUR STORY</p>
          <h1>Built for people who<br />believe India tastes better<br />local.</h1>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <div className="container about-mission-inner">
          <div className="about-mission-left">
            <p className="about-label">THE PROBLEM</p>
            <h2>Swiggy delivers.<br />Zomato delivers.<br />Nobody discovers.</h2>
          </div>
          <div className="about-mission-right">
            <p>
              You can get butter chicken in Chennai and dosa in Delhi. That's great.
              But what about the <strong>Achappam from a 70-year-old bakery in Thrissur</strong>?
              The <strong>Til Rewri made in a village outside Amritsar</strong>?
              The <strong>Nolen Gur candy</strong> your Bengali friend brought from home once and you never found again?
            </p>
            <p>
              These snacks exist. Millions of people make them. But they never leave their region.
              Snackyatra exists to change that — one box, one region, every month.
            </p>
          </div>
        </div>
      </section>

      {/* Values — ends the page, footer cinematic handles the CTA */}
      <section className="about-values">
        <div className="container">
          <p className="about-label centered">WHAT WE STAND FOR</p>
          <h2 className="centered">Three things.<br />Non-negotiable.</h2>

          <div className="about-values-grid">
            <div className="av-card">
              <span className="av-num">01</span>
              <h3>Local First</h3>
              <p>Every item in every box comes from a small, regional maker. No national brands. No exceptions.</p>
            </div>
            <div className="av-card">
              <span className="av-num">02</span>
              <h3>Real Flavours</h3>
              <p>No artificial preservatives. No imitation. Just authentic recipes passed down through generations.</p>
            </div>
            <div className="av-card">
              <span className="av-num">03</span>
              <h3>Discovery First</h3>
              <p>You won't find these on Amazon. We go to the source — markets, homes, local festivals.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
