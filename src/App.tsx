import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Advantages from "@/components/sections/Advantages";
import Testimonial from "@/components/sections/Testimonial";
import FAQ from "@/components/sections/FAQ";
import Banner from "@/components/sections/Banner";
import Footer from "@/components/layout/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <div id="features"><Features /></div>
        <div id="about"><Advantages /></div>
        <Testimonial />
        <div id="faq"><FAQ /></div>
        <div id="download"><Banner /></div>
      </main>
      <Footer />
    </>
  );
}
