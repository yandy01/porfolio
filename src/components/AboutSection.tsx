import { motion } from "framer-motion";
import { Download } from "lucide-react";
import aboutPortrait from "@/assets/fondporfolio2.png";
import ElectricBorder from '../StarBorder'

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            A Propos 
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          > 
        
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={aboutPortrait}
                alt="About me"
                className="w-full h-full object-cover "
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Développeuse Full Stack
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
               Passionnée de technologie. Mon parcours en réseaux et télécommunications m'a naturellement conduite vers le développement web, que j'ai approfondi par des formations intensives et un apprentissage autodidacte constant.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              Du backend avec Java Spring Boot au frontend avec Angular et React, en passant par le déploiement avec Docker et CI/CD, j'aime maîtriser toute la chaîne de création d'une application.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              Actuellement en formation pratique à Zone01 Dakar, je développe quotidiennement de nouveaux projets et affine mes compétences. Toujours curieuse d'apprendre et prête à relever de nouveaux défis !
            </p>
           
           {/* <ElectricBorder
  as="button"
  className="custom-class "
  color="accent"
  speed="2s"
>
  Télécharger mon CV
</ElectricBorder> */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-body font-medium tracking-wide hover:bg-foreground/90 transition-colors"
            >
              <Download size={18} />
              Télécharger mon CV
              
            </motion.a>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
