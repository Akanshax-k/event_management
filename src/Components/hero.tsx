"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [selectedCity, setSelectedCity] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
  ];

  const images = ["/hero/bge1.jpg", "/hero/bge22.jpg", "/hero/bge3.jpg", "/hero/bge4.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
              index === currentImage ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              willChange: "opacity",
              transform: "translateZ(0)",
              backfaceVisibility: "hidden",
            }}
          ></div>
        ))}
      </div>

      {/* Overlay to smooth transition & prevent flash */}
      <div className="absolute inset-0 bg-black/40 z-[5]" />

      {/* Foreground Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Events That Impress
            <br />
            Prices That Relieve
          </h1>
          <p className="text-xl sm:text-3xl text-white mb-8">
            Plan effortlessly. Book securely. Celebrate elegantly.
          </p>
        </div>

        {/* Selection + Buttons */}
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-3 gap-4">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-4 py-3 rounded-md font-medium text-white bg-[#cb254e] hover:bg-[#df5275] focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            >
              <option value="" className="text-gray-900 bg-white">
                Choose a city
              </option>
              {cities.map((city) => (
                <option key={city} value={city} className="bg-[#5c5355] text-white">
                  {city}
                </option>
              ))}
            </select>

            <button className="w-full bg-[#cb254e] text-white px-4 py-3 rounded-md hover:bg-[#df5275] transition font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Hire Manager
            </button>
            <button className="w-full bg-[#cb254e] text-white px-4 py-3 rounded-md hover:bg-[#df5275] transition font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Hire Vendor
            </button>
          </div>
        </div>

        <div className="mt-8 text-white text-center">
          <p className="text-sm sm:text-base">
            Connect with top event managers and vendors in your city
          </p>
        </div>
      </div>
    </section>
  );
}
