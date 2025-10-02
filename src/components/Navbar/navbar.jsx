import React from "react";
import logo from "../../assets/carLogo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { motion } from "framer-motion"; // ✅ Correct import

const NavMenu = [
  {
    id: 1,
    title: "Home",
    link: "#",
  },
  {
    id: 2,
    title: "About Us",
    link: "#",
  },
  {
    id: 3,
    title: "Bikes",
    link: "#",
  },
  {
    id: 4,
    title: "Cars",
    link: "#",
  },
];

const Navbar = () => {
  return (
    <main className="absolute top-0 left-0 w-full z-20 text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="container max-w-full px-[3%]"
      >
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div>
            <img src={logo} alt="Car Logo" className="w-[100px] invert" />
          </div>
          
          {/* Nav Menu Section */}
          <div className="hidden md:block">
            <ul className="flex gap-8">
              {NavMenu.map((menu) => (
                <li key={menu.id} className="relative group">
                  <a
                    href={menu.link}
                    className="inline-block px-4 py-6 uppercase font-medium transition-all duration-300 hover:text-cyan-200 relative z-10"
                  >
                    {menu.title}
                  </a>
                  {/* Neon Glow */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-cyan-400 rounded-full transition-all duration-500 group-hover:w-4/5 group-hover:shadow-[0_0_10px_#22D3EE,0_0_20px_#22D3EE,0_0_30px_#22D3EE,0_0_40px_#0EA5E9]"></div>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Hamburger Menu Section */}
          <div className="flex items-center gap-6">
            <div className="rounded-icons">
              <GiHamburgerMenu className="text-xl" />
            </div>
            <div className="rounded-icons">
              <FaSearch className="text-xl" />
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default Navbar;