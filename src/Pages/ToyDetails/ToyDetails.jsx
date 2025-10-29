// src/Pages/ToyDetails/ToyDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";

const ToyDetails = () => {
  const { id } = useParams();
  const [toy, setToy] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    fetch("/ToyData.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedToy = data.find((t) => t.toyId === parseInt(id));
        setToy(selectedToy);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(
      `Thank you, ${formData.name}! You have tried ${toy.toyName} successfully.`
    );
    setFormData({ name: "", email: "" });
  };

  if (!toy) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Toy Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-6">
        {/* Toy Image */}
        <div className="flex-shrink-0 w-full md:w-1/3">
          <img
            src={toy.pictureURL}
            alt={toy.toyName}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>

        {/* Toy Info */}
        <div className="flex-1 flex flex-col justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{toy.toyName}</h1>
            <p className="text-gray-700 mt-2">{toy.description}</p>
          </div>
          <div className="mt-4">
            <p className="font-semibold text-red-600">Price: ${toy.price}</p>
            <p className="font-semibold text-yellow-500">
              Rating: {toy.rating}
            </p>
          </div>
        </div>
      </div>

      {/* Try Now Form */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Try Now</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border rounded-lg px-4 py-2 w-full"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border rounded-lg px-4 py-2 w-full"
          />
          <button
            type="submit"
            className="cursor-pointer bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
          >
            Try Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ToyDetails;
