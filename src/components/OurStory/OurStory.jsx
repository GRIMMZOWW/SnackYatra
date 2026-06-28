import "./OurStory.css";
import heroImg from "../../assets/images/hero.png";

function OurStory() {
  return (
    <section className="story">
      <div className="container story-container">

        <div className="story-left">
          <p className="story-label">OUR STORY</p>
          <h2>Every Region<br />Has A Story.</h2>
          <p className="story-text">
            India has thousands of local snacks that never reach supermarket shelves.
            Snackyatra brings those hidden flavors directly from regional makers to
            your doorstep, letting you experience authentic India one box at a time.
          </p>
        </div>

        <div className="story-right">
          <img src={heroImg} alt="Regional snacks from India" />
        </div>

      </div>
    </section>
  );
}

export default OurStory;
