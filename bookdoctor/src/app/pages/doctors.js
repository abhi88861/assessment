import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Doctors() {
  const router = useRouter();
  const { location, specialty } = router.query;

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location || !specialty) return;

    const fetchDoctors = async () => {
      setLoading(true);
      setError(null);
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
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [location, specialty]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {location && specialty && (
        <h1 className="text-3xl font-bold mb-6">
          Doctors in {location} — Specialty: {specialty}
        </h1>
      )}

      {loading && <p className="text-blue-600">Loading doctors...</p>}
      {error && <p className="text-red-600 mb-4">Error: {error}</p>}
      {!loading && !error && doctors.length === 0 && (
        <p>No doctors found for the specified criteria.</p>
      )}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {doctors.map((doc, index) => (
          <div
            key={doc.id || `${doc.name}-${index}`}
            className="border rounded-lg shadow-sm p-6 flex flex-col justify-between"
          >
            <img
              src={doc.photoUrl || "https://via.placeholder.com/150"}
              alt={doc.name}
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{doc.name}</h2>
            <p className="text-gray-600 mb-1">{doc.specialty}</p>
            <p className="text-gray-600 mb-1">{doc.location}</p>
            <p className="text-gray-600 mb-1">{doc.experience} years experience</p>
            <p className="text-gray-600 mb-1">
              Consultation Fee: <span className="font-semibold">₹{doc.consultationFee}</span>
            </p>
            <p className="text-yellow-500 font-semibold">
              Rating: {doc.rating} / 5
            </p>

            <button
              onClick={() => alert("Booking feature coming soon!")}
              className="mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Book Clinic Visit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
