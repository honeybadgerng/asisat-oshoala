import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Gallery = () => {
  const moments = [
    {
      image: "/lovable-uploads/Second.jpg",
      title: "Champions League Glory",
      description: "Celebrating UEFA Champions League victory",
      year: "2021-2023",
      category: "Club Success",
    },
    {
      image: "/lovable-uploads/barcel.jpg",
      title: "Barcelona Legend",
      description: "Trophy celebration at FC Barcelona",
      year: "2019-2024",
      category: "Club Success",
    },
    {
      image: "/lovable-uploads/winner.jpg",
      title: "WAFCON Champion",
      description: "Leading Nigeria to WAFCON victory",
      year: "2014-2018",
      category: "International",
    },
    {
      image: "/lovable-uploads/award.jpg",
      title: "Golden Moment",
      description: "Holding the Ballon d'Or at ceremony",
      year: "2022",
      category: "Individual Honor",
    },
    {
      image: "/lovable-uploads/asasomeh.jpg",
      title: "Award Ceremony",
      description: "African Player of the Year recognition",
      year: "2023",
      category: "Individual Honor",
    },
    {
      image: "/lovable-uploads/baye.jpg",
      title: "Bay FC Signing",
      description: "Official presentation at Bay FC",
      year: "2024",
      category: "New Chapter",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Moment <span className="text-gradient-gold">Gallery</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Capturing the defining moments of a legendary career
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {moments.map((moment, index) => (
            <Card
              key={index}
              className="group overflow-hidden shadow-elegant hover:shadow-premium transition-smooth animate-scale-in cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={moment.image}
                  alt={moment.title}
                  className="w-full h-64 object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <Badge className="absolute top-4 right-4 bg-gold text-black font-semibold">
                  {moment.year}
                </Badge>
              </div>

              <div className="p-6">
                <Badge variant="outline" className="mb-3 text-xs">
                  {moment.category}
                </Badge>
                <h3 className="font-bold text-lg text-primary mb-2 group-hover:text-gold transition-smooth">
                  {moment.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {moment.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Video Section Placeholder */}
        <div className="mt-16">
          <Card className="p-8 text-center bg-gradient-to-r from-primary/5 to-teal/5 border-primary/20">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Career Highlights
            </h3>
            <p className="text-muted-foreground mb-6">
              Watch the most memorable goals and moments from Asisat's career
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Badge variant="outline" className="p-3">
                🥅 Goal in UWCL Final (2019)
              </Badge>
              <Badge variant="outline" className="p-3">
                🏆 Champions League Celebrations
              </Badge>
              <Badge variant="outline" className="p-3">
                ⚽ WAFCON Hat-tricks
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
