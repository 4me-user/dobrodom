import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ClipboardList, Ruler, HardHat, Key } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Konsultacija",
    description: "Dolazak na teren, snimanje prostora i razgovor o vašim željama. Besplatna procena i savetovanje.",
  },
  {
    icon: Ruler,
    number: "02",
    title: "Ponuda i plan",
    description: "Detaljna ponuda sa jasnim cenama, plan radova po fazama i realan rok završetka. Bez skrivenih troškova.",
  },
  {
    icon: HardHat,
    number: "03",
    title: "Izvođenje radova",
    description: "Profesionalni majstori izvode radove po planu. Nedeljni izveštaji i foto-dokumentacija. Zaštita prostora.",
  },
  {
    icon: Key,
    number: "04",
    title: "Predaja ključeva",
    description: "Završno čišćenje, testiranje svih instalacija i predaja renoviranog prostora. Garancija na izvedene radove.",
  },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="divider-accent mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            Kako <span className="text-gradient">Radimo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transparentne ponude, ugovoreni rokovi, stalna komunikacija i uredno gradilište.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="relative text-center group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative z-10 inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary border-2 border-border group-hover:border-primary transition-colors duration-500 mb-6">
                <step.icon className="text-primary" size={28} />
              </div>
              <span className="block font-heading text-xs text-primary font-bold tracking-widest mb-2">
                {step.number}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
