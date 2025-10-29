import React, { useEffect, useState } from "react";
import ToysCard from "./ToysCard";
import AOS from "aos";
import "aos/dist/aos.css";

const Alltoys = () => {
  const [toysData, setToysData] = useState([]); // default [] to avoid undefined map

  useEffect(() => {
    fetch("/ToyData.json")
      .then((res) => res.json())
      .then((data) => {
        setToysData(data || []);
        // ensure AOS recalculates positions after data is set
        // if AOS not initialized elsewhere, initialize here (safe guard)
        try {
          if (!AOS) return;
          // If AOS wasn't initialized globally, initialize with defaults
          if (!AOS?.__initialized) {
            AOS.init({
              duration: 800,
              once: false,
              mirror: true,
              easing: "ease-in-out",
            });
            // mark as initialized to avoid re-init (simple flag)
            AOS.__initialized = true;
          } else {
            AOS.refresh();
          }
        } catch (err) {
          // fail silently if AOS not available
          // console.warn("AOS refresh/init failed", err);
        }
      })
      .catch((error) => console.error("Error fetching toys:", error));
  }, []);

  // If items update later, refresh AOS again
  useEffect(() => {
    if (toysData.length) {
      AOS.refresh();
    }
  }, [toysData]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 sm:py-12">
        {/* Title */}
        <h4
          className="text-center font-extrabold text-2xl sm:text-4xl lg:text-5xl 
                      bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 
                      bg-clip-text text-transparent tracking-wide drop-shadow-lg mb-8"
          data-aos="fade-down"
          data-aos-delay="50"
        >
          Popular Collections
        </h4>

        {/* Toys Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 p-0"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          {toysData?.map((toyData, index) => (
            // wrap each card to attach individual AOS attrs (staggered)
            <div
              key={toyData.toyId}
              data-aos="fade-up"
              data-aos-delay={50 + index * 80} // 50ms + 80ms per index
              data-aos-offset="120"
              data-aos-anchor-placement="top-bottom"
              className="w-full"
            >
              <ToysCard toyData={toyData} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Alltoys;
