import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import serviceBathroom from "@/assets/service-bathroom.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";
import serviceElectric from "@/assets/service-electric.jpg";
import servicePainting from "@/assets/service-painting.jpg";

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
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
          {service.details.map((detail: string) => (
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
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      title: t('services.service1.title'),
      description: t('services.service1.description'),
      image: serviceBathroom,
      details: [
        t('services.service1.details.0'),
        t('services.service1.details.1'),
        t('services.service1.details.2'),
        t('services.service1.details.3'),
      ],
    },
    {
      title: t('services.service2.title'),
      description: t('services.service2.description'),
      image: serviceKitchen,
      details: [
        t('services.service2.details.0'),
        t('services.service2.details.1'),
        t('services.service2.details.2'),
        t('services.service2.details.3'),
      ],
    },
    {
      title: t('services.service3.title'),
      description: t('services.service3.description'),
      image: serviceElectric,
      details: [
        t('services.service3.details.0'),
        t('services.service3.details.1'),
        t('services.service3.details.2'),
        t('services.service3.details.3'),
      ],
    },
    {
      title: t('services.service4.title'),
      description: t('services.service4.description'),
      image: servicePainting,
      details: [
        t('services.service4.details.0'),
        t('services.service4.details.1'),
        t('services.service4.details.2'),
        t('services.service4.details.3'),
      ],
    },
  ];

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
            {t('services.title')} <span className="text-gradient">{t('services.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            {t('services.subtitle')}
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
