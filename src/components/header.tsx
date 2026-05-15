import { useState } from "react";
import { Menu, X } from "lucide-react"; // for menu icons

const Headerr = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black shadow-md fixed top-0 left-0 w-full z-50 border-b border-gray-200">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Left side - Logo */}
        <h1 className="font-bold text-[19px] text-white dark:text-white border border-white p-[5px]">IRUM SABA</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex justify-center gap-8">
          <a href="#home" className="text-white hover:text-purple-700 font-medium">Home</a>
          <a href="#about" className="text-white hover:text-purple-700 font-medium">About</a>
          <a href="#projects" className="text-white hover:text-purple-700 font-medium">Portfolio</a>
          <a href="#contact" className="text-white hover:text-purple-700 font-medium">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-black shadow-md px-6 py-4 space-y-3 border-t border-white/10">
          <a href="#home" className="block text-white hover:text-purple-400 font-medium">Home</a>
          <a href="#about" className="block text-white hover:text-purple-400 font-medium">About</a>
          <a href="#projects" className="block text-white hover:text-purple-400 font-medium">Portfolio</a>
          <a href="#contact" className="block text-white hover:text-purple-400 font-medium">Contact</a>
        </div>
      )}
    </header>
  );
};

export default Headerr;
