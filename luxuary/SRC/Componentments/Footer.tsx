import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="gradient-dark py-16">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">Luxe Salon</h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              Experience luxury and excellence in every detail. Your beauty is our passion.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-primary-foreground mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="w-5 h-5 mt-0.5 text-accent" />
                <span>123 Luxury Avenue, Suite 100<br />New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="w-5 h-5 text-accent" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="w-5 h-5 text-accent" />
                <span>hello@luxesalon.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-primary-foreground mb-4">Hours</h4>
            <div className="space-y-2 text-primary-foreground/70">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent" />
                <div>
                  <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-primary-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full gradient-luxury flex items-center justify-center hover:opacity-80 transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full gradient-luxury flex items-center justify-center hover:opacity-80 transition-smooth"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Luxe Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
