import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getLocationById } from "../services/rickAndMorty";

function LocationDetail() {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLocation() {
      try {
        setLoading(true);
        const data = await getLocationById(id);
        setLocation(data);
        setError(null);
      } catch {
        setError("Failed to load location.");
      } finally {
        setLoading(false);
      }
    }

    fetchLocation();
  }, [id]);

  if (loading) return <p className="p-6 text-center text-xl">Loading location...</p>;
  if (error) return <p className="p-6 text-center text-red-500 text-xl">{error}</p>;

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">{location.name}</h2>
      <p className="text-lg mb-2">
        <span className="font-semibold">Type:</span> {location.type}
      </p>
      <p className="text-lg mb-4">
        <span className="font-semibold">Dimension:</span> {location.dimension}
      </p>

      <h3 className="text-2xl font-bold mb-2 text-white">Residents</h3>
      <ul className="list-disc list-inside">
        {location.residents.length === 0 && <li>No residents</li>}
        {location.residents.map((res, index) => (
          <li key={index}>
            <a
              href={res}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              {res}
            </a>
          </li>
        ))}
      </ul>

      <Link
        to="/locations"
        className="inline-block mt-6 px-6 py-3 bg-green-400 text-white rounded-lg hover:bg-green-500 transition"
      >
        Back to Locations
      </Link>
    </div>
  );
}

export default LocationDetail;
