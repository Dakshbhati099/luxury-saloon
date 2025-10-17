import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingDialog } from "./BookingDialog";

const packages = [
  {
    name: "Essential",
    price: "$150",
    description: "Perfect for regular maintenance",
    features: [
      "Precision Cut & Style",
      "Blow Dry Finish",
      "Scalp Massage",
      "Styling Product",
    ],
  },
  {
    name: "Signature",
    price: "$280",
    description: "Our most popular package",
    features: [
      "Consultation & Cut",
      "Partial Highlights or Color",
      "Deep Conditioning Treatment",
      "Blow Dry & Style",
      "Complimentary Touch-up",
    ],
    popular: true,
  },
  {
    name: "Luxury",
    price: "$450",
    description: "The ultimate pampering experience",
    features: [
      "Full Color Service",
      "Precision Cut & Design",
      "Keratin Treatment",
      "Luxury Scalp Treatment",
      "Professional Styling",
      "Take-home Products",
    ],
  },
];

export const PricingPackages = () => {
  return (
    <section className="py-24 gradient-elegant">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Signature Packages</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Curated packages designed to give you the complete luxury experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative shadow-soft hover:shadow-luxury transition-smooth ${
                pkg.popular ? "border-accent border-2" : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-luxury text-primary px-4 py-1 rounded-full text-sm font-semibold shadow-luxury">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                </div>
                <CardDescription>{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <BookingDialog>
                  <Button
                    variant={pkg.popular ? "luxury" : "outline"}
                    className="w-full"
                  >
                    Book Package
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
