import { useTranslation } from "react-i18next";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-narrow px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="font-heading text-2xl font-bold text-foreground">DobroDom</span>
              <span className="font-heading text-2xl font-bold text-primary">RS</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('footer.brand')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#usluge" className="hover:text-primary transition-colors">{t('footer.service1')}</a></li>
              <li><a href="#usluge" className="hover:text-primary transition-colors">{t('footer.service2')}</a></li>
              <li><a href="#usluge" className="hover:text-primary transition-colors">{t('footer.service3')}</a></li>
              <li><a href="#usluge" className="hover:text-primary transition-colors">{t('footer.service4')}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+381628950411" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Phone size={14} /> +381 62 895 04 11
                </a>
              </li>
              <li>
                <a href="mailto:dobrodom.rs@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Mail size={14} /> dobrodom.rs@gmail.com
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <a href="https://wa.me/381628950411" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <MessageCircle size={16} />
                </a>
                <a href="https://t.me/dobrodomrs" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                  <Send size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
