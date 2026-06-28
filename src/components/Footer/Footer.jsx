import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Cinematic banner — swap background-image for video later */}
      <div className="footer-cinematic">
        <div className="footer-cinematic-bg" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="footer-cinematic-overlay" />
        <div className="footer-cinematic-content">
          <p className="footer-cinematic-label">START YOUR JOURNEY</p>
          <h2>Taste something<br />you've never tasted.</h2>
          <p>One region. One box. Every month.</p>
          <Link to="/shop" className="footer-cinematic-btn">Explore Boxes</Link>
        </div>
      </div>

      {/* Footer links */}
      <div className="footer-main">
        <div className="container footer-inner">

          <div className="footer-brand">
            <h3>SNACKYATRA</h3>
            <p>India's first regional snack subscription. Authentic flavours from the source.</p>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Navigate</p>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/cart">Cart</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Regions</p>
            <Link to="/shop">South India</Link>
            <Link to="/shop">North India</Link>
            <Link to="/shop">West India</Link>
            <Link to="/shop">East India</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Connect</p>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">hello@snackyatra.in</a>
            <a href="#">Mumbai, India</a>
          </div>

        </div>

        <div className="container footer-bottom">
          <p>© 2026 Snackyatra. Built with React + Vite.</p>
          <p>Crafted with pride for India.</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
