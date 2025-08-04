import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, Star } from "lucide-react";

const Impact = () => {
  const achievements = [
    {
      icon: Star,
      title: "First African to Score in UWCL Final",
      description:
        "Made history in 2019 and became the first African to win the tournament",
      impact: "Paved the way for African women in European football",
    },
    {
      icon: Globe,
      title: "Three FIFA World Cups",
      description:
        "First African to score in three successive FIFA Women's World Cups",
      impact: "Consistent excellence on football's biggest stage",
    },
    {
      icon: Heart,
      title: "Asisat Oshoala Foundation",
      description:
        "Founded Football4girls tournament in Lagos to develop young talent",
      impact: "Inspiring the next generation of African footballers",
    },
    {
      icon: Users,
      title: "Nike Ambassador & Forbes 30 Under 30",
      description:
        "Global brand partnerships and recognition as a young leader",
      impact: "Representing African excellence on the world stage",
    },
  ];

  const milestones = [
    {
      year: "2021",
      achievement: "FIFA Technical Advisory Group",
      description: "Appointed to help grow women's football globally",
    },
    {
      year: "2022",
      achievement: "Ballon d'Or Nomination",
      description: "First African woman nominated for the prestigious award",
    },
    {
      year: "2024",
      achievement: "FIFA Marta Award Nominee",
      description: "Recognized for the most beautiful goal in women's football",
    },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Impact & <span className="text-gradient-gold">Legacy</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beyond the goals and trophies - building a lasting legacy for
            African women's football
          </p>
        </div>

        {/* Trailblazing Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <Card
              key={index}
              className="p-8 shadow-elegant hover:shadow-premium transition-smooth hover:scale-[1.02] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full">
                  <achievement.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-primary mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    {achievement.description}
                  </p>
                  <Badge className="bg-teal/10 text-teal border-teal/20">
                    {achievement.impact}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Foundation & Advocacy */}
        <Card className="p-8 mb-16 bg-gradient-to-r from-gold/5 to-teal/5 border-gold/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Asisat Oshoala Foundation
              </h3>
              <p className="text-muted-foreground mb-6">
                Through the Football4girls tournament in Lagos, Asisat is
                nurturing the next generation of African female footballers,
                providing opportunities and inspiration for young girls to
                pursue their dreams in football.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span>Annual Football4girls tournament in Lagos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span>Youth development programs</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span>Mentorship for young female athletes</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <img
                  src="/lovable-uploads/barleg.jpg"
                  alt="Asisat in action"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <Badge className="bg-gold text-black font-semibold">
                  Role Model & Inspiration
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Global Recognition */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-primary mb-8">
            Global Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-lg transition-smooth animate-slide-in-right"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <Badge className="bg-gold text-black font-semibold mb-3">
                  {milestone.year}
                </Badge>
                <h4 className="font-bold text-primary mb-2">
                  {milestone.achievement}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {milestone.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="p-8 bg-primary text-white">
            <h3 className="text-2xl font-bold mb-4">Continuing the Journey</h3>
            <p className="mb-6 max-w-2xl mx-auto opacity-90">
              As Asisat continues to break barriers and inspire at Bay FC, her
              legacy grows beyond football - championing opportunities for
              African women worldwide.
            </p>
            <Button
              size="lg"
              className="bg-gold text-black hover:bg-gold/90 font-semibold transition-bounce"
            >
              Learn About the Foundation
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Impact;
