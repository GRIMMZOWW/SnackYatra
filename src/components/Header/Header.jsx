import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Header.css";

// Check outside component so it works on first render too
function checkMobile() {
  return window.innerWidth <= 900;
}

export default function Header() {
  const { cartItems } = useCart();
  const location = useLocation();
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(checkMobile);

  const isHome = location.pathname === "/";

  function getHeaderClass() {
    if (!isHome) return "header header--white";
    if (scrolled || hovered) return "header header--white";
    return "header header--transparent";
  }

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(checkMobile());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isTransparent = isHome && !scrolled && !hovered;

  return (
    <>
      <header
        className={getHeaderClass()}
        onMouseEnter={() => !isMobile && setHovered(true)}
        onMouseLeave={() => !isMobile && setHovered(false)}
      >
        <div className="header__inner">

          {/* DESKTOP LEFT NAV — never renders on mobile */}
          {!isMobile && (
            <nav className="header__left">
              <NavLink to="/" className={({ isActive }) => isActive ? "header__link active" : "header__link"}>HOME</NavLink>
              <NavLink to="/shop" className={({ isActive }) => isActive ? "header__link active" : "header__link"}>SHOP</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? "header__link active" : "header__link"}>ABOUT</NavLink>
            </nav>
          )}

          {/* LOGO — always */}
          <Link to="/" className="header__logo">
            <span className={`header__logo-badge ${isTransparent ? "badge--light" : "badge--dark"}`}>
              SY
            </span>
            <span className="header__logo-text">SNACKYATRA</span>
          </Link>

          {/* DESKTOP RIGHT NAV — never renders on mobile */}
          {!isMobile && (
            <nav className="header__right">
              <NavLink to="/cart" className={({ isActive }) => isActive ? "header__link active" : "header__link"}>
                CART {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </NavLink>
            </nav>
          )}

          {/* MOBILE HAMBURGER — only on mobile */}
          {isMobile && (
            <button
              className={`header__toggle ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          )}

        </div>
      </header>

      {/* MOBILE DROPDOWN — only on mobile */}
      {isMobile && (
        <div className={`header__mobile ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" className="header__mobile-link" onClick={() => setMenuOpen(false)}>HOME</NavLink>
          <NavLink to="/shop" className="header__mobile-link" onClick={() => setMenuOpen(false)}>SHOP</NavLink>
          <NavLink to="/about" className="header__mobile-link" onClick={() => setMenuOpen(false)}>ABOUT</NavLink>
          <NavLink to="/cart" className="header__mobile-link" onClick={() => setMenuOpen(false)}>
            CART {totalItems > 0 && `(${totalItems})`}
          </NavLink>
        </div>
      )}
    </>
  );
}
