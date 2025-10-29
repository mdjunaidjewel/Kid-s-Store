// src/Pages/Dashboard/Dashboard.jsx
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthProvider";
import { updateProfile } from "firebase/auth";
import { auth } from "../../Firebase/firebase.config"; // 🔹 তোমার firebase config import করো
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false); // ফর্ম show/hide
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

  // 🔄 Spinner for 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // 🌀 Loading Spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <span className="loading loading-spinner loading-lg text-cyan-500"></span>
      </div>
    );
  }

  // 🔹 Update Handler
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });

      toast.success("Profile updated successfully!");
      setEditMode(false);
      window.location.reload(); // Refresh to show updated info
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile.");
    }
  };

  // Helper: initials from name/email
  const getInitials = (text) => {
    if (!text) return "U";
    const parts = text.split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white border rounded-lg shadow-md p-8 text-center w-full max-w-md">
        <h2 className="text-3xl font-semibold text-green-600 mb-4">
          Welcome, {user?.displayName || "User"}!
        </h2>

        {/* Picture name */}
        <div className="mx-auto mb-4">
          {user?.photoURL ? (
            <div className="relative inline-block group">
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="w-24 h-24 rounded-full border-4 border-green-400 shadow-sm object-cover"
              />
              {/*overlay */}
              <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-3 translate-y-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <span className="bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg">
                  {user.displayName || user.email}
                </span>
              </div>
            </div>
          ) : (
            /* Fallback*/
            <div className="relative inline-block group">
              <div className="w-24 h-24 rounded-full border-4 border-green-400 shadow-sm flex items-center justify-center text-xl font-semibold bg-gray-200 text-gray-700">
                {getInitials(user?.displayName || user?.email)}
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-3 translate-y-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <span className="bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg">
                  {user.displayName || user.email}
                </span>
              </div>
            </div>
          )}
        </div>

        <p className="text-gray-800 text-lg font-medium mb-4">
          📧 {user?.email}
        </p>

        {/*Update Profile */}
        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className=" cursor-pointer mt-4 bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            Update Profile
          </button>
        ) : (
          <form onSubmit={handleUpdate} className="mt-4 space-y-3">
            <input
              type="text"
              placeholder="Enter new name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              placeholder="Enter new photo URL"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              className="input input-bordered w-full"
              required
            />
            <div className="flex justify-between mt-3">
              <button
                type="submit"
                className="cursor-pointer bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="cursor-pointer bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
