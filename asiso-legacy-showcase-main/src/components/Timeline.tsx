import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Timeline = () => {
  const timelineData = [
    {
      period: "2015-16",
      club: "Liverpool",
      achievements: ["9 appearances", "3 goals", "First African in WSL"],
      color: "bg-red-600"
    },
    {
      period: "2016-17", 
      club: "Arsenal",
      achievements: ["11 appearances", "2 goals", "FA Cup Winner 2016"],
      color: "bg-red-700"
    },
    {
      period: "2017-19",
      club: "Dalian Quanjian",
      achievements: ["League titles", "Golden Boot (23 goals in 20 apps)", "Top scorer"],
      color: "bg-blue-600"
    },
    {
      period: "2019-24",
      club: "FC Barcelona",
      achievements: ["162 appearances", "117 goals", "3× UEFA Champions League", "Multiple Liga F titles", "First African to score in UWCL final"],
      color: "bg-blue-800",
      highlight: true
    },
    {
      period: "2024-present",
      club: "Bay FC",
      achievements: ["Joined Feb 1, 2024", "Scored on debut vs Angel City", "Current squad #8"],
      color: "bg-teal-600"
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Career <span className="text-gradient-gold">Timeline</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey through clubs and achievements that shaped a legend
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full accent-gradient rounded-full hidden md:block"></div>
          
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <div 
                key={index}
                className={`relative flex items-center animate-fade-in-up ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 accent-gradient rounded-full border-4 border-white shadow-lg z-10 hidden md:block"></div>
                
                {/* Content Card */}
                <Card className={`w-full md:w-5/12 p-6 shadow-elegant transition-smooth hover:shadow-premium hover:scale-[1.02] ${
                  item.highlight ? 'ring-2 ring-gold/20 bg-gradient-to-r from-gold/5 to-transparent' : ''
                }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                    <Badge variant="outline" className="font-semibold">
                      {item.period}
                    </Badge>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-primary mb-3">{item.club}</h3>
                  
                  <div className="space-y-2">
                    {item.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                        <span className="text-muted-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>
                  
                  {item.highlight && (
                    <div className="mt-4 pt-4 border-t border-gold/20">
                      <Badge className="bg-gold text-black font-semibold">
                        Career Highlight
                      </Badge>
                    </div>
                  )}
                </Card>
                
                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;