import { Link } from "react-router-dom";
import "./EditorialBanner.css";

function EditorialBanner() {
  return (
    <section className="editorial-banner">

      <div className="editorial-overlay"></div>

      <div className="container editorial-content">

        <p className="editorial-label">
          DISCOVER THE UNKNOWN
        </p>

        <h2>
          Every Box Tells
          <br />
          A New Story
        </h2>

        <p className="editorial-text">
          From the mountains of Kashmir to the beaches of Kerala,
          every region has flavors waiting to be discovered.
          We bring those authentic experiences directly to your home.
        </p>

        <Link to="/shop" className="editorial-btn">
          Explore Collection
        </Link>

      </div>

    </section>
  );
}

export default EditorialBanner;