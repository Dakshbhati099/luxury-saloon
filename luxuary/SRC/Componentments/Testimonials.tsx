import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Mitchell",
    service: "Balayage & Styling",
    rating: 5,
    text: "Absolutely amazing experience! Isabella transformed my hair beyond my expectations. The salon atmosphere is so luxurious and the attention to detail is impeccable.",
  },
  {
    name: "Emily Rodriguez",
    service: "Bridal Package",
    rating: 5,
    text: "Sofia made my wedding day perfect! The bridal updo was stunning and lasted all day. I felt like an absolute princess. Highly recommend for special occasions!",
  },
  {
    name: "Jennifer Park",
    service: "Precision Cut",
    rating: 5,
    text: "Marcus gave me the best haircut I've ever had. He really listened to what I wanted and executed it flawlessly. The salon is beautiful and the service is top-notch.",
  },
  {
    name: "Amanda Chen",
    service: "Color & Treatment",
    rating: 5,
    text: "The luxury treatment was exactly what my hair needed. The results are incredible - my hair has never looked or felt better. Worth every penny!",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Love</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our valued clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-border shadow-soft hover:shadow-luxury transition-smooth"
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.service}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
