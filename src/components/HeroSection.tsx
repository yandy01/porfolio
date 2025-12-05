import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroPortrait from "@/assets/fondporfolio1.png";
// import GhostCursor from "../GhostCursor";
import DecryptedText from '../DecryptedText';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
       {/* GhostCursor overlay on the image border */}
                        {/* <GhostCursor
                          className="absolute inset-0"
                          trailLength={30}
                          inertia={0.6}
                          grainIntensity={0.08}
                          bloomStrength={0.15}
                          bloomRadius={1.2}
                          bloomThreshold={0.02}
                          brightness={1.2}
                          color="#f78a25ff"
                          mixBlendMode="screen"
                          edgeIntensity={0.7}
                          zIndex={10}
                        /> */}
      {/* Left Section - Image (50%) */}
      <div className="relative w-1/2 h-screen">
        <img
          src={heroPortrait}
          alt="Creative designer portrait"
          className="w-full h-full object-cover object-[center_20%]"
        />
        {/* Gradient for smooth transition to black */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black" />
      </div>

      {/* Right Section - Black Background (50%) */}
      <div className="relative w-1/2 h-screen bg-black flex items-center justify-center px-12 lg:px-24">
      
        {/* Content in black section */}
        <div className="text-right mr-10 lg:mr-7">
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4"
          >
            Ndieme Mbengue
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-base md:text-lg lg:text-xl text-white/90 max-w-md ml-auto leading-relaxed"
          >
            <DecryptedText
            text="Web Developper / Designer"
            // className="text-2xl font-semibold text-center"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
            
          </motion.p>
          <div style={{ marginTop: '4rem' }}>

</div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#portfolio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 hover:text-white transition-colors z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="border-2 border-white/40 rounded-full p-2"
        >
          <ChevronDown size={20} />
        </motion.div>
        <span className="mt-2 text-xs tracking-widest uppercase font-body">Scroll</span>
      </motion.a>
    </section>
  );
};

export default HeroSection;




// import { motion } from "framer-motion";
// import { ChevronDown } from "lucide-react";
// import heroPortrait from "@/assets/fondporfolio1.png";

// const HeroSection = () => {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen flex items-center justify-center overflow-hidden"
//     >
//       {/* Background Image */}
//       <div className="absolute inset-0">
//         <img
//           src={heroPortrait}
//           alt="Creative designer portrait"
//           className="w-full h-full object object-[center_20%]"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background" />
//       </div>

//       {/* Content */}
//       <div className="relative z-10 text-center px-6">
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="font-display text-3xl md:text-4xl lg:text-6xl font-bold text-right text-foreground mb-6"
//         >
//           Ndieme Mbengue
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="font-display text-xl md:text-2xl lg:text-3xl text-foreground/90 max-w-2xl mx-auto text-right leading-relaxed"
//         >
//           Web Developper / Desinger
//         </motion.p>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.a
//         href="#portfolio"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.8, delay: 0.8 }}
//         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-foreground/60 hover:text-foreground transition-colors"
//       >
//         <motion.div
//           animate={{ y: [0, 8, 0] }}
//           transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
//           className="border-2 border-foreground/40 rounded-full p-2"
//         >
//           <ChevronDown size={20} />
//         </motion.div>
//         <span className="mt-2 text-xs tracking-widest uppercase font-body">Scroll</span>
//       </motion.a>
//     </section>
//   );
// };

// export default HeroSection;
