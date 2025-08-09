"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function DoctorsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [specialty, setSpecialty] = useState(searchParams.get("specialty") || "");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      if (!location || !specialty) return;

      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `http://localhost:8081/api/doctors?location=${encodeURIComponent(
            location
          )}&specialty=${encodeURIComponent(specialty)}&page=0&size=10`
        );
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        setDoctors(data.content || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [location, specialty]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.append("location", location.trim());
    if (specialty.trim()) params.append("specialty", specialty.trim());
    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex flex-col md:flex-row md:gap-4">
         <input
  type="text"
  placeholder="City or Locality (e.g., JP Nagar)"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
  className="flex-grow rounded-lg border border-black px-4 py-3 text-black placeholder-gray-500 focus:border-blue-600 focus:ring focus:ring-blue-300 outline-none shadow-sm"
/>
<input
  type="text"
  placeholder="Specialty (e.g., Dermatologist)"
  value={specialty}
  onChange={(e) => setSpecialty(e.target.value)}
  className="flex-grow rounded-lg border border-black px-4 py-3 text-black placeholder-gray-500 focus:border-blue-600 focus:ring focus:ring-blue-300 outline-none shadow-sm"
/>

          <button
            type="submit"
            className="mt-4 md:mt-0 bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Search
          </button>
        </div>
      </form>

      {loading && <div className="text-center text-gray-500">Loading...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}

      {!loading && !error && location && specialty && doctors.length === 0 && (
        <div className="text-center text-gray-500">
          No doctors found for the specified criteria.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc, index) => (
          <div
            key={doc.id || `${doc.name}-${index}`}
            className="bg-white rounded-lg shadow p-6 flex flex-col"
          >
            <img
              src={doc.photoUrl || "https://via.placeholder.com/150"}
              alt={doc.name}
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-700 mb-2">{doc.name}</h3>
            <p className="text-gray-700 mb-1">
              <strong>Specialization:</strong> {doc.specialization}
            </p>
            <p className="text-gray-700 mb-1">
              <strong>Location:</strong> {doc.location}
            </p>
            <p className="text-gray-700 mb-1">
              <strong>Experience:</strong> {doc.experience} years
            </p>
            <p className="text-gray-700 mb-1">
              <strong>Fee:</strong> ₹{doc.fee}
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Rating:</strong> {doc.rating}
            </p>
            <button
              onClick={() => alert("Booking feature coming soon!")}
              className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Book Clinic Visit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
