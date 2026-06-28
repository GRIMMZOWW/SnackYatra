import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ box }) {
  return (
    <Link to={`/box/${box.id}`} className="product-card">

      <div className="product-image">

        <img
          src={box.image}
          alt={box.name}
        />

        <div className="product-overlay">

          <span className="product-view">
            Explore Collection →
          </span>

        </div>

      </div>

      <div className="product-info">

        <p className="product-region">
          {box.region}
        </p>

        <h3>
          {box.name}
        </h3>

        <p className="product-tagline">
          {box.tagline}
        </p>

        <div className="product-bottom">

          <span className="product-price">
            ₹{box.price}
          </span>

          <span className="product-rating">
            ⭐ {box.rating}
          </span>

        </div>

      </div>

    </Link>
  );
}

export default ProductCard;