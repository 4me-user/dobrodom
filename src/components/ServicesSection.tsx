import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";
import serviceElectric from "@/assets/service-electric.jpg";
import servicePainting from "@/assets/service-painting.jpg";

const services = [
  {
    title: "Kupatila i Kuhinje",
    description: "Zamena instalacija, hidroizolacija, postavljanje keramike i sanitarija uz preciznu završnu obradu. Kompletna rekonstrukcija od podloge do poslednjeg detalja.",
    image: serviceBathroom,
    details: ["Hidroizolacija", "Keramičarski radovi", "Zamena instalacija", "Montaža sanitarija"],
  },
  {
    title: "Adaptacija Ključ u Ruke",
    description: "Projekat, rušenje, zidanje, instalacije, keramika, podovi i završni radovi u jednoj organizaciji. Od ideje do useljenja.",
    image: serviceKitchen,
    details: ["Projektovanje", "Rušenje i zidanje", "Sve instalacije", "Završni radovi"],
  },
  {
    title: "Elektrika i Vodovod",
    description: "Potpuna rekonstrukcija razvodnih kutija, osigurača, rasvete i vodovoda uz testiranje i garanciju na izvedene radove.",
    image: serviceElectric,
    details: ["Električne instalacije", "Vodovodne instalacije", "Grejanje", "Testiranje sistema"],
  },
  {
    title: "Završni Radovi",
    description: "Precizno postavljanje podova i pločica, priprema zidova, gletovanje i bojenje bez nereda i prašine. Dekorativne tehnike po želji.",
    image: servicePainting,
    details: ["Gletovanje i moleraj", "Postavljanje parketa", "Dekorativne tehnike", "Profesionalno čišćenje"],
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-lg bg-card card-hover"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">{service.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
        <ul className="flex flex-wrap gap-2">
          {service.details.map((detail) => (
            <li key={detail} className="text-xs font-heading font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="usluge" className="section-padding bg-background">
      <div className="container-narrow" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="divider-accent mb-4" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Naše Ključne <span className="text-gradient">Usluge</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Specijalizovani smo za kompletne adaptacije stanova, kupatila, kuhinja i lokala. 
            Svaki projekat vodimo od ideje do useljenja.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
