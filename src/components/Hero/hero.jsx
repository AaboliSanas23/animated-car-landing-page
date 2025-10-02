import React from "react";
import CarPng from "../../assets/car.png";
import BuildingImage from "../../assets/buildingImage.jpg";
import { FaArrowRight } from "react-icons/fa";
import Navbar from "../Navbar/navbar";
import { motion } from "framer-motion"; // ✅ Correct import

const bgImage = {
  backgroundImage: `url(${BuildingImage})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const Hero = () => {
  return (
    <main style={bgImage}>
      <div className="w-full">
        <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--primaryDark)] min-h-screen">
          <div className="w-full text-white">
            {/* Navbar */}
            <Navbar />
            
            {/* Hero Section */}
            <section
              className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:pt-[8%] md:pt-[13%] md:pb-[5%] lg:min-h-[800px] px-4 sm:px-6 lg:px-12 xl:px-20 py-8 lg:py-0"
              
            >
              {/* Left Content */}
              <div className="flex md:pl-[13%] flex-col justify-center space-y-6 lg:space-y-8 order-1 lg:order-1 mt-[30%] lg:mt-0">
                <motion.div
                  className="space-y-6 lg:space-y-8"
                  initial={{ opacity: 0, y: -100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.5,
                    duration: 0.4,
                  }}
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight uppercase text-center lg:text-left">
                    Honda
                    <br />
                    <span className="text-transparent text-outline block">
                      Sports EV
                    </span>
                  </h1>
                  
                  <div className="flex justify-center lg:justify-start ">
                    <motion.button
                      initial={{ opacity: 0, y: -30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 10,
                        delay: 0.7,
                        duration: 0.4,
                      }}
                      className="outline-btn flex items-center gap-3 group px-6 py-3 text-sm sm:text-base"
                    >
                      Explore
                      <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-200" />
                    </motion.button>
                  </div>
                </motion.div>

                {/* Features Section */}
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.9,
                    duration: 0.4,
                  }}
                  className="bg-black/40 p-4 sm:p-6 space-y-3 lg:max-w-[450px] mx-auto lg:mx-0 "
                >
                  <h1 className="text-lg sm:text-xl uppercase font-semibold">Vehicle features</h1>
                  <p className="text-xs sm:text-sm leading-relaxed sm:leading-loose">
                    The car features rear-hinged suicide doors. Yuki Terai is
                    credited with the exterior design. The interior fits four
                    adults, with the front passengers seated on a single bench
                    seat. The dashboard is decorated in wood trim with a long
                    digital screen as the instrument and infotainment panel.
                  </p>
                </motion.div>
              </div>

              {/* Right Content - Car Image */}
              <div className="relative flex items-center pr-[30%] justify-center order-2 lg:order-2 lg:mt-0 mt-8">
                <motion.img
                  initial={{ opacity: 0, x: 200 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1 }}
                  src={CarPng}
                  alt="Honda Sports EV Car"
                  className="w-full max-w-[400px] lg:max-w-[500px] xl:max-w-[600px] h-auto relative z-30 object-contain"
                />
                
                {/* Glowing Circle */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8,
                    duration: 0.8,
                  }}
                  className="border-[10px] sm:border-[15px] lg:border-[18px] border-cyan-200 rounded-full h-[140px] w-[150px] sm:h-[180px] sm:w-[190px] lg:h-[300px] lg:w-[310px] xl:h-[380px] xl:w-[390px] glowing-shadow absolute top-1/2 left-[60%] transform -translate-x-1/2 -translate-y-1/2"
                ></motion.div>
                
                {/* Background Text */}
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 1.2,
                    duration: 0.8,
                  }}
                  className="absolute md:top-4 lg:top-30 left-0 lg:-left-4 z-[1] hidden sm:block"
                >
                  <h1 className="text-[70px] sm:text-[100px] lg:text-[130px] xl:text-[160px] font-bold text-cyan-200/10 leading-none">
                    Sport
                  </h1>
                </motion.div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;