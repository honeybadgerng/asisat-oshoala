import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Portrait */}
          <div className="relative animate-slide-in-right">
            <div className="relative overflow-hidden rounded-2xl shadow-elegant">
              <img
                src="/lovable-uploads/best.jpg"
                alt="Asisat Oshoala with trophies"
                className="w-full h-[600px] object-cover transition-smooth hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </div>

          {/* Biography */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                About <span className="text-gradient-gold">Asisat</span>
              </h2>
              <div className="w-20 h-1 accent-gradient rounded-full mb-8"></div>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Born in Lagos, Nigeria, Asisat Lamina Oshoala's journey began at
                Robo FC and Rivers Angels before making history as the first
                African to play in the Women's Super League with Liverpool and
                Arsenal.
              </p>

              <p>
                Her stellar career took her from the WSL to China's Dalian
                Quanjian, where she claimed league titles and Golden Boot
                honors, before her legendary stint at FC Barcelona where she
                scored 117 goals and won three UEFA Champions League titles.
              </p>

              <p>
                Now at Bay FC since February 2024, Asisat continues to break
                barriers and inspire the next generation of African footballers
                while cementing her legacy as one of the greatest forwards in
                women's football history.
              </p>
            </div>

            {/* Personal Details */}
            <Card className="p-6 bg-secondary/50 border-none">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-primary mb-2">
                    Personal Details
                  </h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      <span className="font-medium">Born:</span> October 9, 1994
                    </p>
                    <p>
                      <span className="font-medium">Height:</span> 1.60 m
                    </p>
                    <p>
                      <span className="font-medium">Position:</span> Forward
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Nickname</h4>
                  <p className="text-gradient-gold font-bold text-lg">
                    "Àgba Baller"
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
