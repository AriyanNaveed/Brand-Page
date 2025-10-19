import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <main className="flex flex-col md:flex-row w-full max-w-[1100px] h-[calc(90vh-72px)] mx-auto mt-[45px] md:ml-[157px] items-center justify-between overflow-hidden">
      {/* Left Content */}
      <div className="flex-1">
        <h1 className="font-[750] text-[60px] md:text-[100px] leading-[60px] md:leading-[85px] text-center md:text-left">
          YOUR FEET DESERVE <br /> THE BEST
        </h1>

        <p className="max-w-[600px] mt-5 mb-4 text-center md:text-left text-sm md:text-base">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO <br /> HELP YOU WITH OUR
          SHOES. YOUR FEET DESERVE <br /> THE BEST AND WE’RE HERE TO HELP YOU
          WITH OUR <br />
          SHOES.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 justify-center md:justify-start">
          <button className="cursor-pointer bg-[var(--red)] text-white px-4 py-1.5 h-8 font-medium hover:opacity-90">
            Shop Now
          </button>
          <button className="cursor-pointer px-4 py-1.5 h-8 font-medium border border-black">
            Category
          </button>
        </div>

        <div className="mt-2 flex flex-col items-center md:items-start">
          <p className="text-sm mb-2">Also Available On</p>
          <div className="flex items-center gap-4">
            <img src="flipkart.png" alt="Flipkart" className="h-6" />
            <img src="amazon.png" alt="Amazon" className="h-6" />
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 mt-6 md:mt-0 flex justify-center md:justify-end">
        <motion.img
          src="shoe_image.png"
          alt="product"
          className="w-[300px] sm:w-[500px] md:w-[530px]"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </main>
  );
};

export default Hero;
