"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearchLocation, FaUserMd } from "react-icons/fa";

export default function HomePage() {
  const [location, setLocation] = useState("");
  const [specialty, setSpecialty] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location.trim() || !specialty.trim()) {
      alert("Please enter both location and specialty");
      return;
    }
    const query = `?location=${encodeURIComponent(location)}&specialty=${encodeURIComponent(specialty)}`;
    router.push(`/doctors${query}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-800 to-blue-900 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-tight">
          Find Your Doctor, Dentist & Clinic
        </h1>
        <p className="text-center text-gray-600 mb-8 text-lg">
          Search top specialists and clinics in your city.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4"
        >
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 flex-grow">
            <FaSearchLocation className="text-blue-600 mr-2" />
            <input
              type="text"
              placeholder="City or Locality (e.g., Bangalore)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent flex-grow outline-none text-black placeholder-gray-500"
            />
          </div>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 flex-grow">
            <FaUserMd className="text-blue-600 mr-2" />
            <input
              type="text"
              placeholder="Specialty (e.g., Dermatologist)"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="bg-transparent flex-grow outline-none text-black placeholder-gray-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 shadow-lg transition"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}
