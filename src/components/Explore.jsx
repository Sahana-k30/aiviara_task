import React, { useState } from "react";

// IMPORT ALL MINI CARS + MAIN CAR IMAGES
import bj30Green from "../assets/hero1.jpg";
import bj30Black from "../assets/hero2.jpg";
import bj30Blue from "../assets/hero3.jpg";
import bj80Mini from "../assets/hero4.jpg";
import bj40Mini from "../assets/hero6.jpg";
import f40Mini from "../assets/hero3.jpg";

// MAIN CAR FULL IMAGES
import bigBj30Green from  "../assets/hero3.jpg";
import bigBj30Black from  "../assets/hero6.jpg";
import bigBj30Blue from  "../assets/hero2.jpg";

// BACKGROUND
import background from "../assets/hero2.jpg";

const Explore = () => {
  const carModels = [
    {
      name: "BJ30 Green",
      mini: bj30Green,
      main: bigBj30Green,
    },
    {
      name: "BJ30 Black",
      mini: bj30Black,
      main: bigBj30Black,
    },
    {
      name: "BJ30 Blue",
      mini: bj30Blue,
      main: bigBj30Blue,
    },
    {
      name: "BJ80",
      mini: bj80Mini,
      main: bigBj30Green,
    },
    {
      name: "BJ40",
      mini: bj40Mini,
      main: bigBj30Blue,
    },
    {
      name: "F40",
      mini: f40Mini,
      main: bigBj30Black,
    },
  ];

  const [selectedCar, setSelectedCar] = useState(carModels[0]);

  return (
    <section className='relative w-full py-10 md:py-20 bg-transparent'>
      <h2 className='m-10 text-center text-black font-bold text-4xl pd-7'> EXPLORE YOUR BAIC</h2>  
      <div>
        <ul className='flex flex-wrap align-center justify-center gap-6 md:gap-10 mb-6 text-black font-medium'>
            <li>Off-road</li>
            <li>Sedan</li>
            <li>XUV</li>
            <li>EV</li>
        </ul>
      </div>
      {/* Mini Cars Row */}
      <div className="flex justify-center gap-6 md:gap-10 mb-15 flex-wrap">
        {carModels.map((car, index) => (
          <div
            key={index}
            className={`cursor-pointer transition-opacity duration-300 ${
              car.name === selectedCar.name ? "opacity-100" : "opacity-40"
            }`}
            onClick={() => setSelectedCar(car)}
          >
            <img
              src={car.mini}
              alt={car.name}
              className="w-28 md:w-36 hover:opacity-100"
            />
          </div>
        ))}
      </div>

      {/* Main Car Display */}
      <div className="w-full flex justify-center items-center">
        <img
          key={selectedCar.main} // forces animation on change
          src={selectedCar.main}
          alt="Car Main View"
          className="w-[90%] md:w-[70%] xl:w-[55%] transition-all duration-700 ease-out animate-fadeIn"
        />
      </div>

      {/* Color Selector (Optional) */}
      <div className="flex justify-center mt-6 gap-3">
        <div className="w-7 h-7 squared-full bg-green-600 border-4 border-transparent hover:border-amber-700 transition"></div>
        <div className="w-7 h-7 squared-full bg-black border-2 border-transparent hover:border-amber-700 transition"></div>
        <div className="w-7 h-7 squared-full bg-blue-700 border-2 border-transparent hover:border-amber-700 transition"></div>
        <div className="w-7 h-7 squared-full bg-amber-700 border-2 border-transparent hover:border-amber-700 transition"></div>
        <div className="w-7 h-7 squared-full bg-amber-400 border-2 border-transparent hover:border-amber-700 transition"></div>
      </div>

      <div className='flex flex-wrap justify-center gap-6 mt-10'>
        <button className='text-black pt-2 pb-2 pl-15 pr-15 border-black-700 border-2 '>Test Drive</button>
        <button className='text-black pt-2 pb-2 pl-15 pr-15 border-black-700 border-2'> View VR</button>
      </div>
    </section>
  );
};

export default Explore;
