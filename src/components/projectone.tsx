
import { motion } from 'framer-motion';

const Projectone = () => {
  // Array of image paths - easier to manage
  const screenshots = [
    "/Screenshot (63).png",
    "/public/Screenshot (64).png",
    "/public/Screenshot (65).png",
    "/public/Screenshot (66).png", // Fixed typo
    "/public/Screenshot (67).png",
    "/public/Screenshot (69).png",
    "/public/image.png",
    "/public/Screenshot (71).png",
    "/public/Screenshot (72).png",
    "/public/Screenshot (73).png",
    "/public/Screenshot (74).png",
    "/public/Screenshot (75).png",
    "/public/Screenshot (76).png",
    "/public/Screenshot (77).png",
    "/public/Screenshot (79).png",
    "/public/Screenshot (80).png"
  ];

  return (
    <section className="min-h-screen bg-black text-white p-6 md:p-12 overflow-hidden">
      {/* Title Section (Framer Motion Entrance) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Dental Web</h1>
        <p className="text-xl text-gray-400  text-justify  max-w-2xl mx-auto">
          "Opera Dental is a high-performance, modern web application designed to streamline the digital presence of a professional dental clinic. Built using React.js and styled with Tailwind CSS, the project focuses on a 'Patient-First' user experience, featuring a clean, clinical aesthetic with a responsive 12-column grid layout. I implemented a modular component architecture to handle diverse sections—including a dynamic Service Showcase, Specialist Team profiles, and an interactive Blog module. To bring the UI to life, I integrated Framer Motion for smooth, scroll-triggered animations and a custom-built Image Preview (Lightbox) modal that allows users to engage with clinical results in high definition. From the secure Login/Sign-up interface to the dark-themed professional Footer, every element is optimized for speed and cross-device compatibility, demonstrating a deep understanding of modern front-end workflows and polished UI/UX principles."
        </p>
      </motion.div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {screenshots.map((src, index) => (
          <motion.div 
            key={index}
            // 1. Defined Scroll Animation States
            initial={{ 
              opacity: 0, 
              // Alternate start position (Left vs Right)
              x: index % 2 === 0 ? -100 : 100 
            }}
            whileInView={{ 
              opacity: 1, 
              x: 0 // Destination
            }}
            transition={{ 
              duration: 1.2, 
              ease: [0.17, 0.55, 0.55, 1], // Slow, smooth entry
              delay: index * 0.1, // Staggered entry (one after another)
            }}
            viewport={{ once: true, amount: 0.3 }} // Animation triggers 30% into view
            
            // 2. Dynamic Styling (Tailwind CSS)
            className={`
              /* General card style */
              bg-gray-900 p-4 rounded-2xl shadow-xl border border-gray-800
              transition-shadow duration-300
              /* Width constraint */
              max-w-[480px] mx-auto
              /* Hover Effect */
              hover:shadow-cyan-900/40
            `}
          >
            <img 
              src={src} 
              alt={`Screen ${index + 1}`} 
                         
              className="w-full h-auto rounded-lg object-contain"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projectone;