import HeroSection from "../components/sections/HeroSection";
import SocialsNav from "../components/SocialsNav";
import Products from "../components/sections/Products";
import Footer from "../components/Footer";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <>
      <SocialsNav />
      <main>
        <HeroSection />
        <Products />
      </main>
      <Footer />
    </>
  );
}

export default Home;
