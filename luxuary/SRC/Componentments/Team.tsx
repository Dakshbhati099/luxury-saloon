import { Card, CardContent } from "@/components/ui/card";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const team = [
  {
    name: "Isabella Laurent",
    role: "Master Stylist",
    specialty: "Color Specialist",
    image: team1,
  },
  {
    name: "Marcus Chen",
    role: "Senior Stylist",
    specialty: "Precision Cuts",
    image: team2,
  },
  {
    name: "Sofia Rodriguez",
    role: "Bridal Specialist",
    specialty: "Updo & Extensions",
    image: team3,
  },
  {
    name: "Alexandre Dubois",
    role: "Creative Director",
    specialty: "Editorial Styling",
    image: team4,
  },
];

export const Team = () => {
  return (
    <section className="py-24 gradient-dark">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
            Meet Our Artists
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Our award-winning team of stylists brings years of expertise and passion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card
              key={index}
              className="bg-card/10 backdrop-blur-sm border-primary-foreground/10 hover:border-accent/50 transition-smooth overflow-hidden group"
            >
              <CardContent className="p-0">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-primary-foreground/70 text-sm">{member.specialty}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
