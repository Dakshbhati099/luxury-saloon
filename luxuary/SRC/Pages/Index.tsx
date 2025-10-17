import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Team } from "@/components/Team";
import { Gallery } from "@/components/Gallery";
import { PricingPackages } from "@/components/PricingPackages";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <WhyChooseUs />
      <PricingPackages />
      <Team />
      <Gallery />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
