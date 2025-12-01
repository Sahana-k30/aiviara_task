import { useEffect, useState } from "react";
import logo from '../assets/logooo.jpg';


const Hero = () => {
  // Store images from assets folder
  const images = [
    "/assets/hero1.jpg",
    "/assets/hero2.jpg",
    "/assets/hero3.jpg",
    "/assets/hero4.jpg",
    "/assets/hero5.jpg",
    "/assets/hero6.jpg",
    "/assets/hero6.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const slide = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(slide);
  }, []);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHover, setIsHover] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bgClass =
    isScrolled || isHover
      ? "bg-white shadow-md text-black"
      : "bg-transparent text-white";
  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* Background slideshow */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500ms
          ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
        
        />
      ))}

      {/* Transparent Header */}
      <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between 
      px-10 py-6 z-20 transition-all duration-300 ${bgClass}`}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <h1 className='text-4xl text-red-500 font-bold ml-30'>BAIC</h1>

      <ul className="hidden md:flex gap-10 font-medium tracking-wide">
        <li className="cursor-pointer hover:text-gray-600">Models</li>
        <li className="cursor-pointer hover:text-gray-600">Innovation</li>
        <li className="cursor-pointer hover:text-gray-600">About</li>
        <li className="cursor-pointer hover:text-gray-600">Newsroom</li>
        <li className="cursor-pointer hover:text-gray-600">Connect</li>
        <li className="cursor-pointer hover:text-gray-600">Worldwide</li>
      </ul>

      <div className="text-sm cursor-pointer hover:text-gray-600">
        EN ▼
      </div>
    </nav>
      {/* Text on top of hero image */}
      <div className="absolute inset-0 flex flex-col align-items mt-50 ml-20 text-black z-10">
        <h1 className="text-4xl mt:text-5xl font-bold drop-shadow-xl tracking-widest">
          TO NEW VISTAS
        </h1>
        
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {images.map((_, index) => (
            <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 w-7 rounded-full transition-all duration-300 
                ${currentIndex === index ? "bg-white" : "bg-white/10 hover:bg-white/70"}`}
            />
        ))}
        </div>


      

      
    </div>


  );
};

export default Hero;
