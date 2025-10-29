import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  useEffect(() => {
    try {
      if (!AOS) return;
      if (!AOS.__initialized) {
        AOS.init({
          duration: 800,
          once: false, // scroll up/down করলে আবার animate হবে
          mirror: true,
          easing: "ease-in-out",
        });
        AOS.__initialized = true;
      } else {
        AOS.refresh();
      }
    } catch (err) {
      // ignore AOS errors
    }
  }, []);

  return (
    <div id="services" className="py-16 ">
      <section className="w-11/12 mx-auto">
        <h2
          className="text-2xl font-bold text-center text-pink-600"
          data-aos="fade-down"
          data-aos-delay="50"
        >
          Our{" "}
          <span
            className="text-blue-500 underline underline-offset-4"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            Toy Store Services
          </span>
        </h2>

        <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {/* Card 1 */}
          <div
            className="group bg-white border border-pink-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-pink-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="150"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-truck text-5xl text-pink-500 group-hover:text-blue-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-pink-600">
              Fast Toy Delivery
            </h3>
            <p className="text-gray-600 pt-2">
              Get your favorite toys delivered to your home quickly and because
              happy kids can’t wait to play!
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="group bg-white border border-blue-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-blue-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="220"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-baby-carriage text-5xl text-blue-500 group-hover:text-pink-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-blue-600">
              Baby Toys Collection
            </h3>
            <p className="text-gray-600 pt-2">
              Explore safe, soft, and colorful toys specially designed for
              newborns and toddlers.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="group bg-white border border-yellow-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-yellow-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="290"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-cubes text-5xl text-yellow-500 group-hover:text-pink-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-yellow-600">
              Educational Toys
            </h3>
            <p className="text-gray-600 pt-2">
              Learning made fun! Puzzles, building blocks, and brain games for
              kids of all ages.
            </p>
          </div>

          {/* Card 4 */}
          <div
            className="group bg-white border border-green-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-green-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="360"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-gift text-5xl text-green-500 group-hover:text-blue-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-green-600">
              Gift Wrapping
            </h3>
            <p className="text-gray-600 pt-2">
              Surprise your loved ones! We offer beautiful and playful gift
              wrapping for all toys.
            </p>
          </div>

          {/* Card 5 */}
          <div
            className="group bg-white border border-purple-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-purple-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="430"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-store text-5xl text-purple-500 group-hover:text-pink-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-purple-600">
              In-Store Play Zone
            </h3>
            <p className="text-gray-600 pt-2">
              Bring your kids to our fun play area! Try toys before you buy in a
              safe, happy space.
            </p>
          </div>

          {/* Card 6 */}
          <div
            className="group bg-white border border-orange-200 flex justify-center items-center flex-col p-6 rounded-xl shadow-md hover:shadow-orange-300 hover:scale-105 transition-all duration-300 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay="500"
            data-aos-offset="120"
          >
            <i className="fa-solid fa-star text-5xl text-orange-400 group-hover:text-blue-500"></i>
            <h3 className="text-xl font-semibold text-gray-800 mt-3 group-hover:text-orange-600">
              Special Discounts
            </h3>
            <p className="text-gray-600 pt-2">
              Get exclusive deals and festive discounts — because smiles should
              be affordable!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
