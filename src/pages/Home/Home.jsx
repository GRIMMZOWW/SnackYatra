import Hero from "../../components/Hero/Hero";
import HomeFeatured from "../../components/HomeFeatured/HomeFeatured";
import StoryStrip from "../../components/StoryStrip/StoryStrip";
import Testimonials from "../../components/Testimonials/Testimonials";
import HomeHowItWorks from "../../components/HomeHowItWorks/HomeHowItWorks";

function Home() {
  return (
    <main>
      <Hero />
      <HomeFeatured />
      <StoryStrip />
      <Testimonials />
      <HomeHowItWorks />
    </main>
  );
}

export default Home;
