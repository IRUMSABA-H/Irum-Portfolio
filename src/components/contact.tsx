

import { FaWhatsapp } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { MdOutlineMailOutline } from "react-icons/md";

 const Contact = () => {
  return (
    <section id="contact" className=" mt-10 p-20 flex flex-col items-center  bg-black gap-5 ">
      <div>
        <h3 className="uppercase text-white  md:text-4xl lg:text-2xl font-bold text-center">
          Contact
        </h3>
      </div>
      <div>
        <h1 className="uppercase text-purple-600 font-bold text-sm md:text-base  text-center">
          feel free to reach out via  any platform below.
        </h1>
      </div>

      <div className="flex flex-row justify-center items-cente gap-4">
        <p>
          <a
            href="tel:+92348-5183124"
           
          >
           <FaPhone  className="text-white hover:text-purple-500"/>
          </a>
        </p>
        <p>
          <a
            href="https://wa.me/923485183124"
            
          >
            <FaWhatsapp className="text-white hover:text-purple-500"/>
          </a>
        </p>
        <p>
          <a
          target="_blank"
            href="https://www.linkedin.com/in/irum-saba-a7050931a"
            
          >
            <CiLinkedin  className="text-white hover:text-purple-500"/>
          </a>
        </p> 
        
        <p>
          <a
          target="_blank"
            href="mailto:ksaba6242@gmail.com"
            
          >
            <MdOutlineMailOutline className="text-white hover:text-purple-500"/>
          </a>
        </p>
      </div>
     
    </section>
  );
};
export default Contact;