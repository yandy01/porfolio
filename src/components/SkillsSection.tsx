import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import DomeGallery from '../DomeGallery';

const skills = [
  { name: "WordPress", percentage: 95 },
  { name: "HTML/CSS", percentage: 90 },
  { name: "React", percentage: 85 },
  { name: "Design", percentage: 88 },
];

const SkillBar = ({ name, percentage }: { name: string; percentage: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <span className="font-body text-foreground">{name}</span>
        <span className="font-body text-muted-foreground">{percentage}%</span>
      </div>
      <div className="h-1 bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="h-full bg-foreground"
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Skills
          </h2>
          <div className="section-divider" /> 
           
        </motion.div>

       
      </div>
      <div className="flex justify-center items-center w-full">
  <div style={{ width: "100vw", height: "80vh" }}>
    <DomeGallery grayscale={false} />
  </div>
</div>


    </section>
  );
};

export default SkillsSection;
