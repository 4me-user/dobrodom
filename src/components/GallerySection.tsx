import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";

const images = [
  { src: gallery1, alt: "Renovirana dnevna soba", category: "Stanovi" },
  { src: gallery2, alt: "Luksuzno kupatilo", category: "Kupatila" },
  { src: gallery3, alt: "Moderna kuhinja", category: "Kuhinje" },
  { src: gallery4, alt: "Elegantna spavaća soba", category: "Stanovi" },
  { src: serviceBathroom, alt: "Svetlo kupatilo", category: "Kupatila" },
  { src: serviceKitchen, alt: "Bela kuhinja", category: "Kuhinje" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="radovi" className="section-padding bg-secondary">
      <div className="container-narrow" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="divider-accent mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Naši <span className="text-gradient">Radovi</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pogledajte primere naših završenih projekata — od kompletnih adaptacija stanova do renoviranja kupatila i kuhinja.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3]"
              onClick={() => setSelected(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-500 flex items-center justify-center">
                <span className="font-heading text-sm font-bold tracking-wider uppercase text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selected}
            alt="Uvećana slika"
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
          />
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
