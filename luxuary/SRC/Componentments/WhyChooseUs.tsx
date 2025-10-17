import { Award, Clock, Heart, Shield, Sparkles, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "Award-Winning Team",
    description: "Our stylists have won multiple industry awards and trained with top salons worldwide",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "We use only the finest professional-grade products from leading luxury brands",
  },
  {
    icon: Users,
    title: "Personalized Service",
    description: "Every client receives a custom consultation to achieve their perfect look",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Extended hours including evenings and weekends to fit your busy lifestyle",
  },
  {
    icon: Shield,
    title: "Satisfaction Guaranteed",
    description: "We stand behind our work with a complete satisfaction guarantee",
  },
  {
    icon: Heart,
    title: "Luxury Experience",
    description: "Enjoy complimentary refreshments and a relaxing atmosphere during your visit",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 gradient-dark">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
            Why Choose Luxe Salon
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Experience the difference that sets us apart from ordinary salons
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/10 backdrop-blur-sm border-primary-foreground/10 hover:border-accent/50 transition-smooth"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-full gradient-luxury flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-primary-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
