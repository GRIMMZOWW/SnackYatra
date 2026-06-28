import "./Hero.css";
import { Link } from "react-router-dom";
import heroBg from "../../assets/images/hero.png";

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>

      <video className="hero-video" autoPlay muted loop playsInline>
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-tag">India's First Regional Snack Subscription</p>
        <h1>The Taste of India</h1>
        <div className="hero-links">
          <Link to="/shop" className="hero-link">EXPLORE BOXES →</Link>
          <Link to="/about" className="hero-link">OUR STORY →</Link>
        </div>
      </div>

    </section>
  );
}

export default Hero;
