import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Renoviranje prostora" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-narrow px-4 md:px-8 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "4rem" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="h-1 bg-primary mb-8"
          />
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-foreground">
            Pretvaramo prostore u mesta u kojima{" "}
            <span className="text-gradient">želite da živite</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
            Kompletna usluga na jednom mestu: projektovanje, rušenje i zidanje,
            vodovod i elektrika, keramika i parket, gletovanje i moleraj. Radimo
            po sistemu ključ u ruke uz poštovanje rokova i garanciju na izvedene radove.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#kontakt" className="btn-primary">
              Započnimo Projekat
            </a>
            <a href="#radovi" className="btn-outline">
              Naši Radovi
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-heading text-xs tracking-[0.3em] uppercase text-muted-foreground">Skroluj</span>
        <ChevronDown className="text-primary animate-scroll-hint" size={20} />
      </motion.div>

      {/* Side contact info */}
      <div className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <div className="w-px h-16 bg-muted-foreground/30" />
        <a
          href="tel:+381628950411"
          className="font-heading text-xs tracking-widest text-muted-foreground [writing-mode:vertical-lr] rotate-180 hover:text-primary transition-colors"
        >
          +381 62 895 04 11
        </a>
        <div className="w-px h-16 bg-muted-foreground/30" />
        <a
          href="mailto:dobrodom.rs@gmail.com"
          className="font-heading text-xs tracking-widest text-muted-foreground [writing-mode:vertical-lr] rotate-180 hover:text-primary transition-colors"
        >
          dobrodom.rs@gmail.com
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
