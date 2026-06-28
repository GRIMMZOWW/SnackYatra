import { useState } from "react";
import { useCart } from "../../context/CartContext";
import boxes from "../../data/boxes";
import "./Products.css";

const REGIONS = ["All", "South India", "North India", "West India", "East India"];

function Products() {
  const [active, setActive] = useState("All");
  const [added, setAdded] = useState({});
  const { addToCart } = useCart();

  const filtered = active === "All" ? boxes : boxes.filter((b) => b.region === active);

  function handleAdd(box) {
    addToCart(box);
    setAdded((prev) => ({ ...prev, [box.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [box.id]: false })), 1500);
  }

  return (
    <section className="products" id="shop">
      <div className="container">

        {/* Header */}
        <div className="products-header">
          <p className="products-label">CURATED COLLECTION</p>
          <h2>Regional Snack Boxes</h2>
        </div>

        {/* Filters */}
        <div className="products-filters">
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

        {/* Grid */}
        <div className="products-grid">
          {filtered.map((box) => (
            <div className="pcard" key={box.id}>

              <div className="pcard-image">
                <img src={box.image} alt={box.name} />
                <div className="pcard-overlay">
                  <p className="pcard-snacks">
                    {box.snacks.slice(0, 3).join(" · ")} + more
                  </p>
                </div>
              </div>

              <div className="pcard-body">
                <p className="pcard-region">{box.region}</p>
                <h3>{box.name}</h3>
                <p className="pcard-tagline">{box.tagline}</p>

                <div className="pcard-footer">
                  <span className="pcard-price">₹{box.price}<small>/month</small></span>
                  <button
                    className={`pcard-btn ${added[box.id] ? "pcard-btn--added" : ""}`}
                    onClick={() => handleAdd(box)}
                  >
                    {added[box.id] ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;
