import Contact from "./Contact";
import Gallery from "./Gallery";
import Services from "./Services";
import About from "./About";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
