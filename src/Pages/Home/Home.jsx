import React, { useState, useEffect } from "react";
import Alltoys from "../AllToys/Alltoys";
import Banner from "../../Components/Banner/Banner";
import Services from "../Services/Services";
import Upcoming from "../Upcoming/Upcoming";

const Home = () => {
  const [loading, setLoading] = useState(true);

  // simulate page/component load (API call এ replace করতে হবে)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full sm:w-11/12 mx-auto relative min-h-screen">
      {/* Spinner Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col sm:flex-row items-center justify-center bg-white bg-opacity-60 p-4">
          <svg
            className="animate-spin h-5 w-5 sm:h-8 sm:w-8 text-black mr-0 sm:mr-4 mb-2 sm:mb-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span className="text-black text-lg sm:text-xl md:text-2xl font-bold text-center">
            Loading..
          </span>
        </div>
      )}

      {/* Page content */}
      {!loading && (
        <div className="flex flex-col gap-12">
          <section>
            <Banner />
          </section>
          <section>
            <Alltoys />
          </section>
          <section>
            <Upcoming />
          </section>
          <section>
            <Services />
          </section>
        </div>
      )}
    </div>
  );
};

export default Home;
