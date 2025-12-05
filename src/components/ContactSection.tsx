import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import ElectricBorder from '../StarBorder'

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Prenon/Nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-background border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-background border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Votre message ici..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full bg-background border border-border px-4 py-4 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                />
              </div>
              {/* <ElectricBorder
                as="button"
                className="custom-class "
                color="accent"
                speed="2s"
              > 
               <Send size={18} />
              Envoyer
              </ElectricBorder> */}
               
                {/* Télécharger mon CV */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-body font-medium tracking-wide hover:bg-foreground/90 transition-colors"
              >
                <Send size={18} />
                Envoyer
               
              </motion.button>
              

            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-background">
                <Mail size={20} className="text-foreground" />
              </div>
              <div>
                <h4 className="font-display text-lg text-foreground mb-1">Email</h4>
                <a href="mailto:info@yourdomain.com" className="text-muted-foreground font-body hover:text-foreground transition-colors">
                  mbengueyandy96@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-background">
                <Phone size={20} className="text-foreground" />
              </div>
              <div>
                <h4 className="font-display text-lg text-foreground mb-1">Téléphone</h4>
                <a href="tel:+123456789012" className="text-muted-foreground font-body hover:text-foreground transition-colors">
                  +221 77 213 28 27
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-background">
                <MapPin size={20} className="text-foreground" />
              </div>
              <div>
                <h4 className="font-display text-lg text-foreground mb-1">Adresse</h4>
                <p className="text-muted-foreground font-body">
                  Mermoz, Dakar<br />
                  
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
