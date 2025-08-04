import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import StatsCounter from "@/components/StatsCounter";
import Awards from "@/components/Awards";
import Gallery from "@/components/Gallery";
import Impact from "@/components/Impact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Timeline />
      <StatsCounter />
      <Awards />
      <Gallery />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
