import React from "react";
import stylish from "../assets/stylish.jpg";

import left1 from "../assets/showrrom__map.jpg";
import left2 from "../assets/interior.jpg";
import left3 from "../assets/plain.jpg";

import right1 from "../assets/frontimage.jpg";
import right2 from "../assets/wheels.jpg";

const Images = () => {
  return (
    <div className="w-full">

      {/*  FULL SCREEN HERO IMAGE  */}
      <section className="relative w-full h-full">
        <img
          src={stylish}
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <p className="absolute left-10 bottom-10 text-white text-2xl font-semibold">
          Some text on image
        </p>
      </section>

      {/* ⭐ LEFT (3) + RIGHT (2) GRID SECTION ⭐ */}
      <div className="w-full px-2 mt-2 flex gap-2">

        {/* LEFT 3 IMAGES */}
        <div className="flex flex-col w-1/2 gap-5">

          <div className="h-[60vh] overflow-hidden rounded-md">
            <img
              src={left1}
              className="w-full h-full object-cover cursor-pointer 
                transition-transform duration-500 hover:scale-110 hover:shadow-xl"
            />
            <p className="absolute left-7 top-7 text-white font-semibold text-lg z-10">
                BAIC IN X
            </p>
          </div>

          <div className="h-[60vh] overflow-hidden rounded-md">
            <img
              src={left2}
              className="w-full h-full object-cover cursor-pointer 
                transition-transform duration-500 hover:scale-110 hover:shadow-xl"
            />
          </div>

          <div className=" relative h-[60vh] overflow-hidden rounded-md">
            <img
              src={left3}
              className="w-full h-full object-cover cursor-pointer 
                transition-transform duration-500 hover:scale-110 hover:shadow-xl"
            />

            <div className='flex inset-0 flex-col absolute justify-center items-center text-white/80'>
              <h2 className="text-6xl font-bold text-center mt-4 mb-6">  Learn eveything <br></br><span className='mt-5 mb-5'> about </span> <br></br>baic here.</h2>
              <button  className="mt-6 border border-white  border-black-3 font-black px-8 py-3 rounded-md hover:bg-white hover:text-black transition"> VIEW MORE </button>
            </div>
          </div>
        </div>

        {/* RIGHT 2 IMAGES */}
        <div className="flex flex-col w-1/2 gap-5">

          <div className="h-[90vh] overflow-hidden rounded-md">
            <img
              src={right1}
              className="w-full h-full object-cover cursor-pointer 
                transition-transform duration-500 hover:scale-110 hover:shadow-xl"
            />
          </div>

          <div className="h-[92vh] overflow-hidden rounded-md">
            <img
              src={right2}
              className="w-full h-full object-cover cursor-pointer 
                transition-transform duration-500 hover:scale-110 hover:shadow-xl"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Images;
