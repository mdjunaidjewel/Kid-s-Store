import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Upcoming = () => {
  const [upComing, setUpcoming] = useState([]);

  useEffect(() => {
    // fetch data
    fetch("/Upcoming.json")
      .then((res) => res.json())
      .then((data) => {
        setUpcoming(data || []);
        // init/refresh AOS after data is set
        try {
          if (!AOS) return;
          if (!AOS.__initialized) {
            AOS.init({
              duration: 800,
              once: false,
              mirror: true,
              easing: "ease-in-out",
            });
            AOS.__initialized = true;
          } else {
            AOS.refresh();
          }
        } catch (err) {
          // ignore AOS errors silently
        }
      })
      .catch((err) => console.log(err));
  }, []);

  // refresh when upComing changes (safeguard)
  useEffect(() => {
    if (upComing.length) {
      try {
        AOS.refresh();
      } catch (err) {}
    }
  }, [upComing]);

  return (
    <div className="py-12 bg-gradient-to-b from-purple-50 to-white">
      {/* 🔹 সুন্দর Header Section */}
      <div className="text-center mb-10">
        <h2
          className="text-sm uppercase tracking-widest text-purple-500 font-semibold"
          data-aos="fade-down"
          data-aos-delay="50"
        >
          Coming Soon
        </h2>

        <h1
          className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent mt-2"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          Our Upcoming Toy Collections
        </h1>

        <p
          className="text-gray-600 max-w-xl mx-auto mt-3 text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="180"
        >
          Discover the next wave of fun and creativity! These exciting new toys
          are arriving soon — stay tuned for their release.
        </p>
      </div>

      {/* 🔹 Main Card Grid */}
      {upComing.length === 0 ? (
        <div
          className="flex justify-center items-center h-40"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <span className="loading loading-spinner text-primary"></span>
        </div>
      ) : (
        <div
          className="max-w-6xl mx-auto px-4 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {upComing.map((toy, index) => (
            <div
              key={toy.toyId ?? toy.id ?? index}
              className="shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200 rounded-lg py-5 px-3 bg-white"
              data-aos="zoom-in"
              data-aos-delay={100 + index * 100} // staggered delay
              data-aos-offset="120"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="border-gray-100 border-2 flex justify-center items-center rounded-2xl overflow-hidden">
                <img
                  className="w-full h-[220px] object-cover"
                  src={toy.pictureURL}
                  alt={toy.toyName}
                />
              </div>

              <div>
                <h1 className="font-bold text-lg mt-2 text-gray-800">
                  {toy.toyName}
                </h1>
                <div className="mt-1">
                  <h2 className="text-red-600 font-medium">
                    Price: ${toy.price}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {toy.shortDescription ?? ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Upcoming;
