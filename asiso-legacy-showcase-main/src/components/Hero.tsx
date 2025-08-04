import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById("about");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: "url('/lovable-uploads/bc.jpg')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold font-poppins">
            <span className="block text-shadow-lg">Asisat Lamina</span>
            <span className="block text-gradient-gold text-shadow-lg">
              Oshoala
            </span>
          </h1>

          <div className="text-lg md:text-xl font-medium space-y-2 opacity-90">
            <p>Forward • Bay FC #8 • Super Falcons Icon</p>
            <p className="text-gradient-gold font-semibold">
              Six-time African Women's Footballer of the Year
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
            <div className="text-center animate-scale-in">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">
                117
              </div>
              <div className="text-sm text-white/80">Goals for Barcelona</div>
            </div>
            <div
              className="text-center animate-scale-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">
                37
              </div>
              <div className="text-sm text-white/80">
                Goals in 61 caps for Nigeria
              </div>
            </div>
            <div
              className="text-center animate-scale-in"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold">
                6×
              </div>
              <div className="text-sm text-white/80">
                African Player of the Year
              </div>
            </div>
          </div>

          <Button
            onClick={scrollToNext}
            size="lg"
            className="bg-gold text-black hover:bg-gold/90 shadow-premium font-semibold px-8 py-3 transition-bounce"
          >
            Explore Achievements
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown
          className="w-6 h-6 text-white/60 cursor-pointer hover:text-white transition-smooth"
          onClick={scrollToNext}
        />
      </div>
    </section>
  );
};

export default Hero;
