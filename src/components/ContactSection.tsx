import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Send, Mail, Phone, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Upit sa sajta - " + formData.name);
    const body = encodeURIComponent(`Ime: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:dobrodom.rs@gmail.com?subject=${subject}&body=${body}`;
  };

  const benefits = [
    t('contact.benefit1'),
    t('contact.benefit2'),
    t('contact.benefit3'),
    t('contact.benefit4'),
    t('contact.benefit5'),
  ];

  return (
    <section id="kontakt" className="section-padding bg-secondary">
      <div className="container-narrow" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="divider-accent mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('contact.title')} <span className="text-gradient">{t('contact.titleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-6">{t('contact.contactInfo')}</h3>
              <div className="space-y-4">
                <a href="tel:+381628950411" className="flex items-center gap-4 p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('contact.phone')}</p>
                    <p className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">+381 62 895 04 11</p>
                  </div>
                </a>

                <a href="mailto:dobrodom.rs@gmail.com" className="flex items-center gap-4 p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('contact.email')}</p>
                    <p className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">dobrodom.rs@gmail.com</p>
                  </div>
                </a>

                <div className="flex gap-3">
                  <a
                    href="https://wa.me/381628950411"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-colors font-heading font-semibold text-sm text-muted-foreground hover:text-primary"
                  >
                    <MessageCircle size={18} />
                    {t('contact.whatsapp')}
                  </a>
                  <a
                    href="https://t.me/dobrodomrs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-colors font-heading font-semibold text-sm text-muted-foreground hover:text-primary"
                  >
                    <Send size={18} />
                    {t('contact.telegram')}
                  </a>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="p-6 rounded-lg bg-card/50 border border-border/50">
              <h4 className="font-heading font-bold text-foreground mb-4">{t('contact.benefits')}:</h4>
              <ul className="space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-lg bg-card border border-border"
          >
            <div>
              <label className="block font-heading text-sm font-medium text-foreground mb-2">{t('contact.form.name')}</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder={t('contact.form.namePlaceholder')}
              />
            </div>
            <div>
              <label className="block font-heading text-sm font-medium text-foreground mb-2">{t('contact.form.email')}</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder={t('contact.form.emailPlaceholder')}
              />
            </div>
            <div>
              <label className="block font-heading text-sm font-medium text-foreground mb-2">{t('contact.form.message')}</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder={t('contact.form.messagePlaceholder')}
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send size={16} className="mr-2" />
              {t('contact.form.submit')}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
