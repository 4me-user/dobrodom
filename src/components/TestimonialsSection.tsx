import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    text: "Dogovor ispoštovan do detalja, a ekipa je ostavljala stan uredan posle svakog dana. Adaptacija kuhinje i dnevne je ispala tačno kako smo zamislili.",
    name: "Jelena P.",
    location: "Beograd",
  },
  {
    text: "Najviše nam je značilo što su sve objasnili unapred i držali se budžeta. Radili su brzo, bez improvizacije, i završili adaptaciju stana bez stresa.",
    name: "Nikola M.",
    location: "Beograd",
  },
  {
    text: "Od prve ponude do završetka sve je bilo transparentno i baš na vreme. Kupatilo izgleda bolje nego što smo očekivali.",
    name: "Ana S.",
    location: "Beograd",
  },
  {
    text: "Komunikacija odlična, majstori uredni i precizni. Preporučujem za kompletnu adaptaciju stana. Sve je urađeno profesionalno.",
    name: "Marko V.",
    location: "Beograd",
  },
  {
    text: "Bez skrivenih troškova i po dogovoru. Bili su realni kada su dali rok i to su ispoštovali. Jedna od stresnijih stvari u mom životu koja je prošla savršeno.",
    name: "Petar K.",
    location: "Beograd",
  },
];

const TestimonialsSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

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
            {t('testimonials.title')} <span className="text-gradient">{t('testimonials.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <Quote className="text-primary/20 absolute -top-4 -left-4 md:-left-12" size={64} />

          <div className="min-h-[200px] flex flex-col items-center justify-center text-center px-4 md:px-16">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-primary text-primary" size={18} />
                ))}
              </div>
              <p className="font-heading text-lg md:text-2xl font-medium text-foreground leading-relaxed mb-8">
                "{testimonials[current].text}"
              </p>
              <p className="font-heading font-bold text-primary">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[current].location}</p>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
