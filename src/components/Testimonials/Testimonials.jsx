import { useState } from "react";
import "./Testimonials.css";

const quotes = [
  {
    id: 1,
    quote: "I've lived in Mumbai for 8 years. I forgot what home tasted like. Then the Kerala box arrived.",
    name: "Priya S.",
    location: "Mumbai, Maharashtra",
    box: "Kerala Spice Box",
  },
  {
    id: 2,
    quote: "My entire office fought over the Nagaland box. Nobody had tasted anything like it. We ordered three more.",
    name: "Arjun M.",
    location: "Bengaluru, Karnataka",
    box: "Nagaland Tribal Box",
  },
  {
    id: 3,
    quote: "I sent the Bengal box to my parents in Kolkata as a joke. They called me crying. The Nolen Gur candy was exactly like their childhood.",
    name: "Roshni D.",
    location: "Delhi, NCR",
    box: "Bengal Mishti Box",
  },
];

function Testimonials() {
  const [active, setActive] = useState(0);

  function prev() {
    setActive((i) => (i === 0 ? quotes.length - 1 : i - 1));
  }

  function next() {
    setActive((i) => (i === quotes.length - 1 ? 0 : i + 1));
  }

  const q = quotes[active];

  return (
    <section className="testi">
      <div className="container testi-inner">

        <p className="testi-label">WHAT PEOPLE SAY</p>

        <div className="testi-quote">
          <span className="testi-mark">"</span>
          <p>{q.quote}</p>
        </div>

        <div className="testi-author">
          <strong>{q.name}</strong>
          <span>{q.location} · {q.box}</span>
        </div>

        <div className="testi-controls">
          <button onClick={prev} aria-label="Previous">←</button>
          <div className="testi-dots">
            {quotes.map((_, i) => (
              <button
                key={i}
                className={`testi-dot ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={`Quote ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={next} aria-label="Next">→</button>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
