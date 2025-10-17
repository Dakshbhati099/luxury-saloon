import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Layered haircut transformation" },
  { src: gallery2, alt: "Balayage color work" },
  { src: gallery3, alt: "Bridal updo styling" },
  { src: gallery4, alt: "Modern pixie cut" },
  { src: gallery5, alt: "Dimensional color highlights" },
  { src: gallery6, alt: "Glamorous wavy styling" },
];

export const Gallery = () => {
  return (
    <section className="py-24 gradient-elegant">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Work</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A glimpse into the artistry and transformations we create
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden shadow-soft hover:shadow-luxury transition-smooth hover:scale-105 cursor-pointer group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-smooth group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
