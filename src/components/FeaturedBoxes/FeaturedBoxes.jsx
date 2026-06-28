import "./FeaturedBoxes.css";
import { Link } from "react-router-dom";
import boxes from "../../data/boxes";
import ProductCard from "../ProductCard/ProductCard";

function FeaturedBoxes() {
  // Show first 2 as featured
  const featured = boxes.slice(0, 2);

  return (
    <section className="featured">
      <div className="container">

        <div className="featured-header">
          <div>
            <p className="featured-label">CURATED COLLECTION</p>
            <h2>Explore India's Finest<br />Snack Boxes</h2>
          </div>
          <Link to="/shop" className="featured-link">View All Boxes →</Link>
        </div>

        <div className="featured-grid">
          {featured.map((box) => (
            <ProductCard key={box.id} box={box} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedBoxes;
