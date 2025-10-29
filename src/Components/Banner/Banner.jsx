import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";

const Banner = () => {
  const slides = [
    {
      image: img1,
      title: "Explore the World of Toys",
      desc: "Discover fun and creativity with our latest toy collection.",
    },
    {
      image: img2,
      title: "Learning Through Play",
      desc: "Educational toys that make learning joyful for every child.",
    },
    {
      image: img3,
      title: "Quality You Can Trust",
      desc: "Premium and safe toys designed to bring endless smiles.",
    },
  ];

  return (
    <div className="max-w-[1000px] w-full mx-auto sm:py-6 px-3 sm:px-6 rounded-xl overflow-hidden pt-20">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="mySwiper rounded-2xl"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover rounded-2xl"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl flex flex-col justify-end p-6 text-white text-center">
                <h2 className="text-xl sm:text-2xl font-bold mb-1 drop-shadow-md">
                  {slide.title}
                </h2>
                <p className="text-sm sm:text-base opacity-90">{slide.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
