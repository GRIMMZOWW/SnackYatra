import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import boxes from "../../data/boxes";
import "./BoxDetail.css";

function BoxDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const box = boxes.find((b) => b.id === id);

  if (!box) {
    return (
      <main className="bd-notfound">
        <div className="container">
          <h1>Box not found.</h1>
          <Link to="/shop">← Back to Shop</Link>
        </div>
      </main>
    );
  }

  function handleAdd() {
    addToCart(box);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <main className="bd">
      <div className="container bd-layout">

        {/* Left — image */}
        <div className="bd-image">
          <img src={box.image} alt={box.name} />
        </div>

        {/* Right — info */}
        <div className="bd-info">
          <p className="bd-region">{box.region} · {box.state}</p>
          <h1>{box.name}</h1>
          <p className="bd-tagline">{box.tagline}</p>

          <p className="bd-price">₹{box.price}<small>/month</small></p>

          <p className="bd-story">{box.story}</p>

          {/* Snacks list */}
          <div className="bd-snacks">
            <p className="bd-snacks-title">WHAT'S INSIDE</p>
            <div className="bd-snacks-grid">
              {box.snacks.map((snack, i) => (
                <div className="bd-snack" key={i}>
                  <span className="bd-snack-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{snack}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Meta */}
          <div className="bd-meta">
            <div><span>Weight</span><strong>{box.weight}</strong></div>
            <div><span>Serves</span><strong>{box.serves}</strong></div>
            <div><span>Delivery</span><strong>{box.delivery}</strong></div>
          </div>

          <button
            className={`bd-btn ${added ? "bd-btn--added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "✓ Added to Cart" : "Add to Cart"}
          </button>

          <Link to="/shop" className="bd-back">← Back to All Boxes</Link>
        </div>

      </div>
    </main>
  );
}

export default BoxDetail;
