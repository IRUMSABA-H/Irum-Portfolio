import { motion } from "motion/react";
import { Link } from "react-router-dom";
const Project = () => {
  return (
    <section id="projects" className="px-8 md:px-20 py-10 bg-black text-white">
      <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Project 1 */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5, delay: 0.2 }}
          viewport={{ once: false }}
        >
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold mb-2">Portfolio Website</h3>
            <p className="text-gray-400 mb-4">
              A modern personal portfolio built with Next.js, Supabase, and
              Tailwind CSS.
            </p>
            <div className="flex gap-3">
              <Link
                to="/projecttwo"
                className="px-4 py-2 border border-purple-600 rounded-lg hover:bg-purple-600 hover:text-white"
              >
                View Details
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Project 2 */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          viewport={{ once: false }}
        >
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold mb-2">Dental Website</h3>
            <p className="text-gray-400 mb-4">
              A responsive Dental interface built with React Hooks.
            </p>
            <div className="flex gap-3">
              <Link
                to="/projectone"
                className="px-4 py-2 border border-purple-600 rounded-lg hover:bg-purple-500 hover:text-white"
              >
                View Details
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5, delay: 0.2 }}
          viewport={{ once: false }}
        >
          {/* Project 3 */}
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold mb-2">
              Hospital Management System
            </h3>
            <p className="text-gray-400 mb-4">
              A Hospital management system built with the next.js and typrscript.
            </p>
            <div className="flex gap-3">
              <Link
                to="/projectthree"
                className="px-4 py-2 border border-purple-600 rounded-lg hover:bg-purple-500 hover:text-white"
              >
                view details
              </Link>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="w-full"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5, delay: 0.2 }}
          viewport={{ once: false }}
        >
          {/* Project 3 */}
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold mb-2">
             Mobile App Portfolio
            </h3>
            <p className="text-gray-400 mb-4">
              A modern personal portfolio built with Next.js, and
              Tailwind CSS..
            </p>
            <div className="flex gap-3">
              <Link
                to="/projectfour"
                className="px-4 py-2 border border-purple-600 rounded-lg hover:bg-purple-500 hover:text-white"
              >
                view details
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Project;
