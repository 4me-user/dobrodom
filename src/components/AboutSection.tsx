import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Shield, Clock, Sparkles, Users } from "lucide-react";

const stats = [
  { value: 150, suffix: "+", label: "Završenih objekata" },
  { value: 200, suffix: "+", label: "Srećnih klijenata" },
  { value: 8, suffix: "", label: "Godina iskustva" },
  { value: 5, suffix: "", label: "Aktivnih timova" },
];

const features = [
  {
    icon: Shield,
    title: "Garancija i kvalitet",
    text: "Garancija na radove i ugrađeni materijal. Radimo samo sa proverenim dobavljačima i koristimo visokokvalitetne materijale.",
  },
  {
    icon: Clock,
    title: "Plan i rokovi",
    text: "Detaljan plan faza i realan rok završetka. Nedeljni izveštaji i foto-dokumentacija toka radova.",
  },
  {
    icon: Sparkles,
    title: "Čist rad",
    text: "Zaštita stana pre početka, odvoz šuta i završno profesionalno čišćenje prostora nakon radova.",
  },
  {
    icon: Users,
    title: "Tim profesionalaca",
    text: "Okupili smo tim majstora i inženjera sa dugogodišnjim iskustvom kako bismo ponudili pouzdan proces i jasan rezultat.",
  },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-heading text-4xl md:text-5xl font-bold text-primary">
      {count}{suffix}
    </span>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="o-nama" className="section-padding bg-secondary">
      <div className="container-narrow" ref={ref}>
        {/* About intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <div className="divider-accent mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Adaptiramo prostore.{" "}
            <span className="text-gradient">Podižemo vrednost</span> života i nekretnine.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Dobrodom je nastao iz ideje da se radovi izvedu kvalitetno, čisto i na vreme. 
            Svaku adaptaciju tretiramo kao da radimo u sopstvenom domu. 
            Preporuke klijenata su nam najvažnije.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="text-center"
            >
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground text-sm mt-2 font-heading font-medium tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Why us */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="flex gap-5 p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 card-hover"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
