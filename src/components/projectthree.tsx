
import { motion } from 'framer-motion';

const ProjecThree = () => {
  // Array of image paths - easier to manage
  const screenshots = [
    "/public/pic1.png",
    "/public/pic2.png",
"/public/pic3.png",
"/public/pic4.png",
"/public/pic5.png",
"/public/pic6.png",
"/public/pic7.png",
"/public/pic8.png",
"/public/pic9.png",
"/public/pic10.png",
"/public/pic11.png",
"/public/pic12.png",
"/public/pic13.png",
"/public/pic14.png",
"/public/pic15.png",
"/public/pic16.png",
"/public/pic17.png",
"/public/pic18.png",
"/public/pic19.png",
"/public/pic20.png",
"/public/pic21.png",
"/public/pic22.png",
"/public/pic23.png",
"/public/pic24.png",
"/public/pic25.png",
"/public/pic26.png",
"/public/pic27.png",
"/public/pic28.png",
"/public/pic29.png",
"/public/pic30.png",
"/public/pic31.png",
"/public/pic32.png",
"/public/pic33.png",
"/public/pic34.png",
"/public/pic35.png",
"/public/pic36.png",

    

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
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Hospital Management System</h1>
        <p className="text-xl text-gray-400  text-justify  max-w-2xl mx-auto">
         "I developed a high-performance healthcare dashboard for an International Hospital project, designed to meet rigorous JCI/JSX healthcare standards for clinical data management. Built using Next.js and TypeScript, the system streamlines complex diagnostic workflows like Refraction and Visual Assessments. I utilized Ant Design to create a professional, user-centric interface and Tailwind CSS for seamless responsiveness. To handle deep-nested medical data, I implemented React Context API for persistent state management across multi-step forms and integrated RTK Query for optimized, real-time data fetching and caching. This project demonstrates my ability to build secure, scalable, and standard-compliant frontend architectures for large-scale healthcare providers."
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

export default ProjecThree;