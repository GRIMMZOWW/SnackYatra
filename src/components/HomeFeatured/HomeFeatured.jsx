import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import boxes from "../../data/boxes";
import "./HomeFeatured.css";

function HomeFeatured() {
  const { addToCart } = useCart();
  const featured = boxes.slice(0, 2);

  return (
    <section className="hf">
      <div className="container">

        <div className="hf-header">
          <div>
            <p className="hf-label">CURATED COLLECTION</p>
            <h2>Regional Snack Boxes</h2>
          </div>
          <Link to="/shop" className="hf-viewall">View All Boxes →</Link>
        </div>

        <div className="hf-grid">
          {featured.map((box) => (
            <div className="hf-card" key={box.id}>
              <Link to={`/box/${box.id}`} className="hf-image">
                <img src={box.image} alt={box.name} />
                <div className="hf-overlay">
                  <span>View Box</span>
                </div>
              </Link>
              <div className="hf-body">
                <p className="hf-region">{box.region} · {box.state}</p>
                <Link to={`/box/${box.id}`}><h3>{box.name}</h3></Link>
                <p className="hf-tagline">{box.tagline}</p>
                <div className="hf-footer">
                  <span className="hf-price">₹{box.price}<small>/month</small></span>
                  <button className="hf-btn" onClick={() => addToCart(box)}>Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HomeFeatured;
