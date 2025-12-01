import React from "react";
import world from "../assets/world.jpg";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img3.jpg";
import img3 from "../assets/img4.jpg";
import img4 from "../assets/img5.jpg";
import img5 from "../assets/img6.jpg";
import img6 from "../assets/img7.jpg";
import img7 from "../assets/img8.jpg";
import img8 from "../assets/img9.jpg";
import img9 from "../assets/img10.jpg";

const Newfeed = () => {
  const NewsData = [
    { img: img1, text: "Latest update on our new model launch" },
    { img: img2, text: "Exclusive behind the scenes showroom view" },
    { img: img3, text: "Upgraded interiors revealed today" },
    { img: img4, text: "Customer experience improved by 40%" },
    { img: img5, text: "Upcoming event this weekend" },
    { img: img6, text: "New partnerships and collaborations" },
    { img: img7, text: "High-performance tests completed" },
    { img: img8, text: "Sneak peek into new innovation hub" },
    { img: img9, text: "Celebrating 10 years of trust" },
  ];

  return (
    <div className="mt-20 mb-20">

      {/* HERO IMAGE */}
      <section className="relative w-full h-full">
        <img src={world} alt="Hero" className="w-full h-full object-cover" />
      </section>

      {/* TITLE */}
      <div className="text-center m-20 text-black font-bold text-4xl">
        <h1>NEWS FEEDS</h1>
      </div>

      {/* 3×3 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">

        {NewsData.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl group shadow-lg"
          >
            {/* IMAGE */}
            <img
              src={item.img}
              alt="news"
              className="w-full h-110 object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* TEXT SLIDE-UP ON HOVER */}
            <div
              className="
                absolute bottom-0 left-0 w-full 
                bg-linear-to-t from-black/80 to-transparent
                translate-y-full group-hover:translate-y-0
                transition-all duration-500 ease-out p-4
              "
            >
              <p className="text-white text-lg font-semibold">
                {item.text}
              </p>
            </div>
          </div>
        ))}

      </div>

      <div className='items-center justify-center flex m-10'>
        <button className='mt-2 mb-2 pt-4 pb-4 pl-10 pr-10 text-2xl text-black border:black-500 border-3'> SHOW MORE </button>
      </div>
    </div>
  );
};

export default Newfeed;
