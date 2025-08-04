import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  delay?: number;
}

const StatItem = ({ value, label, suffix = "", prefix = "", delay = 0 }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const timer = setTimeout(() => {
            let start = 0;
            const end = value;
            const duration = 2000;
            const increment = end / (duration / 16);

            const counter = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCount(end);
                clearInterval(counter);
              } else {
                setCount(Math.floor(start));
              }
            }, 16);
          }, delay);

          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`stat-${label.replace(/\s+/g, '-')}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [value, delay, hasAnimated, label]);

  return (
    <Card className="p-8 text-center shadow-elegant transition-smooth hover:shadow-premium hover:scale-105 group">
      <div 
        id={`stat-${label.replace(/\s+/g, '-')}`}
        className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2 group-hover:animate-glow"
      >
        {prefix}{count}{suffix}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </Card>
  );
};

const StatsCounter = () => {
  const stats = [
    { value: 117, label: "Goals for FC Barcelona", delay: 0 },
    { value: 37, label: "Goals for Nigeria", delay: 200 },
    { value: 6, label: "African Player of the Year", suffix: "×", delay: 400 },
    { value: 3, label: "UEFA Champions League Titles", suffix: "×", delay: 600 },
    { value: 162, label: "Barcelona Appearances", delay: 800 },
    { value: 61, label: "Nigeria Caps", delay: 1000 }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Career <span className="text-gradient-gold">Statistics</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Numbers that tell the story of excellence and dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={stat.delay}
            />
          ))}
        </div>

        {/* Additional Records */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-primary mb-8">Record Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-r from-gold/10 to-transparent border-gold/20">
              <h4 className="font-bold text-lg mb-2">Golden Boot & Golden Ball</h4>
              <p className="text-muted-foreground">2014 FIFA U-20 Women's World Cup</p>
            </Card>
            <Card className="p-6 bg-gradient-to-r from-teal/10 to-transparent border-teal/20">
              <h4 className="font-bold text-lg mb-2">First African UWCL Winner</h4>
              <p className="text-muted-foreground">First African to score in and win UEFA Champions League final</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;