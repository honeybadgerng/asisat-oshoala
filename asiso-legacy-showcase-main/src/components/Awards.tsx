import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Award, Globe } from "lucide-react";

const Awards = () => {
  const awards = [
    {
      title: "CAF African Women's Player of the Year",
      years: ["2014", "2016", "2017", "2019", "2022", "2023"],
      icon: Trophy,
      color: "text-gold",
      bgColor: "bg-gold/10",
      borderColor: "border-gold/20"
    },
    {
      title: "UEFA Women's Champions League",
      years: ["2021", "2022", "2023"],
      icon: Star,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      title: "WAFCON Winner",
      years: ["2014", "2016", "2018"],
      icon: Award,
      color: "text-teal",
      bgColor: "bg-teal/10",
      borderColor: "border-teal/20"
    },
    {
      title: "Special Recognition",
      years: ["MON 2014", "BBC 2015", "Forbes 30U30", "Ballon d'Or Nominee"],
      icon: Globe,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ];

  const milestones = [
    {
      achievement: "Member of the Order of the Niger (MON)",
      year: "2014",
      description: "Honored by Nigerian government for football excellence"
    },
    {
      achievement: "BBC Women's Footballer of the Year",
      year: "2015", 
      description: "First African to win this prestigious award"
    },
    {
      achievement: "First African to score in UWCL Final",
      year: "2019",
      description: "Historic goal against Wolfsburg in Budapest"
    },
    {
      achievement: "Ballon d'Or Féminin Nominee",
      year: "2022",
      description: "First African woman nominated for the award"
    },
    {
      achievement: "FIFA Marta Award Nominee",
      year: "2024",
      description: "Nominated for best goal in women's football"
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Honours & <span className="text-gradient-gold">Awards</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognition and accolades from a career of excellence
          </p>
        </div>

        {/* Trophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {awards.map((award, index) => (
            <Card 
              key={index}
              className={`p-6 text-center ${award.bgColor} ${award.borderColor} border transition-smooth hover:shadow-premium hover:scale-105 animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <award.icon className={`w-12 h-12 ${award.color} mx-auto mb-4`} />
              <h3 className="font-bold text-lg text-primary mb-3">{award.title}</h3>
              <div className="space-y-2">
                {award.years.map((year, idx) => (
                  <Badge key={idx} variant="outline" className="mx-1">
                    {year}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Milestone Timeline */}
        <div className="bg-white rounded-2xl shadow-elegant p-8">
          <h3 className="text-2xl font-bold text-center text-primary mb-8">Historic Milestones</h3>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-smooth animate-slide-in-right"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Badge className="bg-gold text-black font-semibold min-w-fit">
                  {milestone.year}
                </Badge>
                <div className="flex-1">
                  <h4 className="font-bold text-primary mb-1">{milestone.achievement}</h4>
                  <p className="text-muted-foreground text-sm">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="p-8 bg-gradient-to-r from-gold/5 to-teal/5 border-gold/20">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Legacy of Excellence
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              From Lagos to Barcelona to Bay Area, Asisat's journey continues to inspire 
              and break barriers for African women in football worldwide.
            </p>
            <div className="flex justify-center gap-4">
              <Badge className="bg-gold text-black font-semibold px-4 py-2">
                6× African Player of the Year
              </Badge>
              <Badge className="bg-teal text-white font-semibold px-4 py-2">
                First African UWCL Winner
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Awards;