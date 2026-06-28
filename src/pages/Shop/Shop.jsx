import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import boxes from "../../data/boxes";
import "./Shop.css";

const REGIONS = ["All", "South India", "North India", "West India", "East India", "Northeast India"];

function Shop() {
  const [active, setActive] = useState("All");
  const [added, setAdded] = useState({});
  const { addToCart } = useCart();

  const filtered = active === "All" ? boxes : boxes.filter((b) => b.region === active);

  function handleAdd(e, box) {
    e.preventDefault();
    addToCart(box);
    setAdded((prev) => ({ ...prev, [box.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [box.id]: false })), 1500);
  }

  return (
    <main className="shop-page">

      <section className="shop-hero">
        <div className="container">
          <p>DISCOVER</p>
          <h1>All Snack Boxes</h1>
          <p className="shop-hero-sub">Authentic regional flavours, delivered monthly.</p>
        </div>
      </section>

      <section className="shop-products">
        <div className="container">

          <div className="shop-filters">
            {REGIONS.map((r) => (
              <button
                key={r}
                className={`filter-btn ${active === r ? "active" : ""}`}
                onClick={() => setActive(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="shop-grid">
            {filtered.map((box) => (
              <div className="scard" key={box.id}>
                <Link to={`/box/${box.id}`} className="scard-image">
                  <img src={box.image} alt={box.name} />
                  <div className="scard-overlay"><span>View Details</span></div>
                </Link>
                <div className="scard-body">
                  <p className="scard-region">{box.region} · {box.state}</p>
                  <Link to={`/box/${box.id}`}><h3>{box.name}</h3></Link>
                  <p className="scard-tagline">{box.tagline}</p>
                  <p className="scard-snacks">{box.snacks.slice(0,4).join(", ")} +more</p>
                  <div className="scard-footer">
                    <span className="scard-price">₹{box.price}<small>/month</small></span>
                    <button
                      className={`scard-btn ${added[box.id] ? "scard-btn--added" : ""}`}
                      onClick={(e) => handleAdd(e, box)}
                    >
                      {added[box.id] ? "✓ Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="no-results">No boxes found for this region yet.</p>
          )}

        </div>
      </section>

    </main>
  );
}

export default Shop;
