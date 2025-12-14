import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getLocationById, getCharacterByUrl } from "../services/rickAndMorty";

function LocationDetail() {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLocation() {
      try {
        setLoading(true);
        const data = await getLocationById(id);
        setLocation(data);

        const chars = await Promise.all(
          data.residents.map((url) => getCharacterByUrl(url))
        );
        setResidents(chars);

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
  if (!location) return null;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">{location.name}</h2>
      <p className="text-lg mb-2">
        <span className="font-semibold">Type:</span> {location.type}
      </p>
      <p className="text-lg mb-6">
        <span className="font-semibold">Dimension:</span> {location.dimension}
      </p>

      <h3 className="text-2xl font-semibold mb-4 text-white">Residents</h3>
      {residents.length === 0 ? (
        <p className="text-gray-300">No residents</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {residents.map((char) => (
            <Link
              key={char.id}
              to={`/characters/${char.id}`}
              className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-2xl hover:scale-105 transition transform duration-300"
            >
              <img
                src={char.image}
                alt={char.name}
                className="w-full h-48 sm:h-52 md:h-56 object-cover"
              />
              <div className="p-3 text-center">
                <h4 className="font-bold text-lg mb-1 text-white">{char.name}</h4>
                <p
                  className={`text-sm font-semibold ${
                    char.status === "Alive"
                      ? "text-green-400"
                      : char.status === "Dead"
                      ? "text-red-400"
                      : "text-gray-400"
                  }`}
                >
                  {char.status}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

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
