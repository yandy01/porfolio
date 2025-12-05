import { motion } from "framer-motion";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";
// import ElectricBorder from '../ElectricBorder'
import CircularGallery from '../CircularGallery'

const projects = [
  { id: 1, image: work1, title: "Web Design", category: "Design" },
  { id: 2, image: work2, title: "Brand Identity", category: "Branding" },
  { id: 3, image: work3, title: "Mobile App", category: "Development" },
  { id: 4, image: work4, title: "Packaging Design", category: "Design" },
  { id: 5, image: work5, title: "E-Commerce", category: "Development" },
  { id: 6, image: work6, title: "Dashboard UI", category: "Design" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Portfolio
          </h2>
          <div className="section-divider" />
        </motion.div>
       
         {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
           
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-widest text-foreground/60 font-body mb-2">
                  {project.category}
                </span>
                <h3 className="font-display text-2xl text-foreground">
                  {project.title}
                </h3>
              </div>
            </motion.div>
           
          ))}
        </div>  */}
        <div style={{ height: '600px', position: 'relative' }}>
  <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}/>
</div>
        
      </div>
    </section>
  );
};

export default PortfolioSection;
