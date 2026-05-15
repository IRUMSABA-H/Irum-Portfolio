import { motion } from "motion/react";



const About = () => {
  return (
    <div id="about" className="max-w-5xl mx-auto mt-20 px-4 bg-black text-white rounded-3xl shadow-lg py-12">
      {/* About Me Heading */}
         
      <h2 className="text-4xl font-bold text-center mb-12 text-white">About Me</h2>

      {/* Flex container for picture and description */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Picture */}
        <motion.div
        
        className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5 }}
          viewport={{ once: false }}>
        <div className="flex shrink-0 rounded-3xl overflow-hidden w-64 h-80 shadow-lg">
          <img
            src="/piccc.jpeg"
            alt="Irum Saba"
            className="w-full h-full object-cover"
          />
        </div>
        </motion.div>

   <motion.div
          className="w-full md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5, delay: 0.2 }}
          viewport={{ once: false }}
        >
        {/* Description */}
        <div className="flex-1 text-lg leading-relaxed">
          <p>
            Front-End Developer skilled in <span className="text-purple-600">React.js , Next.tsx</span>, <span className="text-purple-600">JavaScript</span>, <span className="text-purple-600">HTML</span>, and  <span className="text-purple-600">CSS</span>, with experience in building
            responsive, interactive web applications. Proficient in developing clean user interfaces, reusable
            components, and API integrations. Familiar with modern styling frameworks such as <span className="text-purple-600">Tailwind CSS</span> and
             <span className=" text-purple-600"> Bootstrap</span>. A quick learner with strong problem-solving abilities and a keen eye for enhancing user
            experience. Highly motivated to contribute to collaborative projects, grow professionally, and deliver
            scalable, efficient web solutions.
          </p>
          <p className="mt-4">
            I focus on crafting intuitive user experiences, writing well-structured code, and continuously learning new tools to stay updated with modern web technologies.
          </p>
          <a
            href="/public/Irum saba, resume.pdf.pdf"
            download
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-500 transition"
          >
            Download Resume
          </a>
        </div>
        </motion.div>
      </div>
      
    </div>
  );
};

export default About;
