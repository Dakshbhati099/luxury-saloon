import { Scissors, Sparkles, Palette, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingDialog } from "./BookingDialog";
import { Button } from "./ui/button";
import serviceCut from "@/assets/service-cut.jpg";
import serviceColor from "@/assets/service-color.jpg";
import serviceTreatment from "@/assets/service-treatment.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";

const services = [
  {
    icon: Scissors,
    title: "Precision Cuts",
    description: "Expert styling tailored to your unique features and lifestyle",
    price: "From $120",
    image: serviceCut,
  },
  {
    icon: Palette,
    title: "Color Mastery",
    description: "Premium coloring techniques including balayage and ombré",
    price: "From $180",
    image: serviceColor,
  },
  {
    icon: Sparkles,
    title: "Luxury Treatments",
    description: "Deep conditioning and keratin treatments for ultimate hair health",
    price: "From $150",
    image: serviceTreatment,
  },
  {
    icon: Heart,
    title: "Bridal Services",
    description: "Make your special day perfect with our bridal packages",
    price: "From $300",
    image: serviceBridal,
  },
];

export const Services = () => {
  return (
    <section data-section="services" className="py-24 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Indulge in our curated selection of premium beauty services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-border shadow-soft hover:shadow-luxury transition-smooth hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-smooth hover:scale-110"
                />
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full gradient-luxury flex items-center justify-center shadow-luxury">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-accent font-semibold text-base">
                  {service.price}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <BookingDialog>
                  <Button variant="outline" className="w-full">
                    Book Now
                  </Button>
                </BookingDialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
