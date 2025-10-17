import { Button } from "@/components/ui/button";
import { BookingDialog } from "./BookingDialog";
import heroImage from "@/assets/hero-salon.jpg";

export const Hero = () => {
  const scrollToServices = () => {
    document.querySelector('[data-section="services"]')?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
            Luxury Redefined
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 font-light leading-relaxed">
            Experience the art of beauty at our exclusive salon. Where elegance meets expertise.
          </p>
          <div className="flex flex-wrap gap-4">
            <BookingDialog>
              <Button size="xl" variant="luxury">
                Book Appointment
              </Button>
            </BookingDialog>
            <Button 
              size="xl" 
              variant="outline" 
              className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={scrollToServices}
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};
