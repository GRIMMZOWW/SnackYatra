import { useEffect, useState } from "react";
import "./LoadingScreen.css";

function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Start fade at 2.2s, fully gone at 2.8s
    const fadeTimer = setTimeout(() => setFading(true), 2200);
    const hideTimer = setTimeout(() => setVisible(false), 2800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`loading ${fading ? "loading--fade" : ""}`}>
      <h1 className="loading-logo">SNACKYATRA</h1>
      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>
    </div>
  );
}

export default LoadingScreen;
