import "./StoryStrip.css";

function StoryStrip() {
  return (
    <section className="strip">
      <div className="container strip-inner">
        <div className="strip-left">
          <p className="strip-label">WHY SNACKYATRA</p>
          <h2>India has 28 states.<br />Each one tastes different.</h2>
        </div>
        <div className="strip-right">
          <p className="strip-text">
            Swiggy and Zomato give you the same 10 dishes in every city.
            Amazon sells mass-produced brands. Nobody curates the small-batch,
            hyperlocal snacks made by regional families for generations.
            That's what we do — one region, one box, every month.
          </p>
          <div className="strip-stats">
            <div className="strip-stat">
              <h3>8+</h3>
              <p>Regions</p>
            </div>
            <div className="strip-stat">
              <h3>64</h3>
              <p>Snack items</p>
            </div>
            <div className="strip-stat">
              <h3>₹279</h3>
              <p>Starting price</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StoryStrip;
