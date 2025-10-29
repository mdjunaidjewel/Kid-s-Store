import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-gray-800 py-5 mt-10 border border-pink-300">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-extrabold text-pink-600 mb-2">
            Kid's Toys 🧸
          </h2>
          <p className="text-sm leading-6">
            Bringing happiness and imagination to your kids with toys that spark
            creativity and fun. 🎨✨
          </p>
        </div>

        {/* Customer Support */}
        <div>
          <h4 className="font-bold text-lg text-pink-600 mb-3">
            Customer Support
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-500 cursor-pointer">FAQs</li>
            <li className="hover:text-pink-500 cursor-pointer">
              Shipping Info
            </li>
            <li className="hover:text-pink-500 cursor-pointer">
              Return Policy
            </li>
            <li className="hover:text-pink-500 cursor-pointer">Track Order</li>
          </ul>
        </div>

        {/* Toy Categories */}
        <div>
          <h4 className="font-bold text-lg text-pink-600 mb-3">
            Toy Categories
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-500 cursor-pointer">
              Building Blocks
            </li>
            <li className="hover:text-pink-500 cursor-pointer">
              Educational Toys
            </li>
            <li className="hover:text-pink-500 cursor-pointer">
              Action Figures
            </li>
            <li className="hover:text-pink-500 cursor-pointer">
              Stuffed Animals
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="font-bold text-lg text-pink-600 mb-3">Follow Us</h4>
          <div className="flex gap-4 text-2xl">
            <a
              href="#"
              className="hover:text-pink-600 transition-transform transform hover:scale-110"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="hover:text-pink-600 transition-transform transform hover:scale-110"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="hover:text-pink-600 transition-transform transform hover:scale-110"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              className="hover:text-pink-600 transition-transform transform hover:scale-110"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="text-center mt-10 text-sm text-gray-600 border-t border-gray-300 pt-4">
        © {new Date().getFullYear()} ToyTopia. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
