import { motion } from "framer-motion";
import { Palette, MessageSquare, Users, Code2, Globe, Smartphone } from "lucide-react";

const services = [
  // {
  //   icon: Palette,
  //   title: "Digital Strategy",
  //   description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  // },
  {
    icon: MessageSquare,
    title: "Designer",
    description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  },
  // {
  //   icon: Users,
  //   title: "User Experience",
  //   description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  // },
  {
    icon: Code2,
    title: "Développement Web",
    description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  },
  {
    icon: Globe,
    title: "Solution WordPress",
    description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  },
  // {
  //   icon: Smartphone,
  //   title: "Mobile Applications",
  //   description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
  // },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          Services
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center p-8 hover:bg-secondary transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 text-foreground/70 group-hover:text-accent transition-colors duration-300">
                <service.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
