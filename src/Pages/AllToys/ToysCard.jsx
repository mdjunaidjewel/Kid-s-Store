import React, { useContext } from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router";
import { AuthContext } from "../../Components/AuthContext/AuthProvider";

const ToysCard = ({ toyData }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleViewMore = () => {
    if (user) {
      navigate(`/details/${toyData.toyId}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="shadow-sm hover:scale-102 duration-150 rounded-sm py-4 px-3 bg-white">
      <div className="text-md flex justify-between items-center pb-5 text-amber-900 font-medium">
        <span>Available: {toyData.availableQuantity}</span>
        <button className="text-2xl cursor-pointer">
          <IoCartOutline />
        </button>
      </div>

      <div className="border-gray-100 border-2 object-cover flex justify-center items-center rounded-2xl cursor-pointer">
        <img
          className="w-[200px] h-[200px]"
          src={toyData.pictureURL}
          alt={toyData.toyName}
        />
      </div>

      <div className="mt-3">
        <h1 className="font-bold">{toyData.toyName}</h1>
        <div>
          <h2 className="text-red-600 font-medium">Price: ${toyData.price}</h2>
          <h2 className="text-yellow-700 mb-2 font-semibold">
            Rating: {toyData.rating}
          </h2>
          <p>
            <span
              onClick={handleViewMore}
              className="cursor-pointer my-3 px-4 py-2 text-sm font-medium text-center transition-all hover:scale-105 duration-600 text-white rounded-md shadow-md bg-gradient-to-r from-[#DA22FF] via-[#9733EE] to-[#DA22FF] bg-[length:100%_auto] hover:bg-[position:right_center]"
            >
              View More..
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ToysCard;
