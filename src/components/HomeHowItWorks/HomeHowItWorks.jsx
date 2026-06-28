import { Link } from "react-router-dom";
import "./HomeHowItWorks.css";

const steps = [
  { number: "01", title: "Pick Your Box", desc: "Choose a region that excites you — Kerala, Punjab, Goa, Bengal and more coming soon." },
  { number: "02", title: "We Pack It", desc: "Local makers hand-pack each box with 8 authentic regional snacks, no mass-produced brands." },
  { number: "03", title: "It Arrives", desc: "Delivered to your door in 2–5 days. A new region, a new experience, every single month." },
];

function HomeHowItWorks() {
  return (
    <section className="hiw">
      <div className="container">

        <div className="hiw-header">
          <p className="hiw-label">THE PROCESS</p>
          <h2>How It Works</h2>
        </div>

        <div className="hiw-steps">
          {steps.map((step) => (
            <div className="hiw-step" key={step.number}>
              <span className="hiw-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="hiw-cta">
          <Link to="/shop" className="hiw-btn">Start Your Journey</Link>
        </div>

      </div>
    </section>
  );
}

export default HomeHowItWorks;
