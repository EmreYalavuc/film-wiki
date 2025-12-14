import { useEffect, useState } from "react";
import { getLocations, getCharacterByUrl } from "../services/rickAndMorty";

function Locations() {
  const [locations, setLocations] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [residentsData, setResidentsData] = useState({}); // { locId: [resident objects] }

  useEffect(() => {
    async function fetchLocationsData() {
      try {
        setLoading(true);
        const data = await getLocations(page);
        setLocations(data.results);
        setError(null);
      } catch {
        setError("Failed to load locations.");
      } finally {
        setLoading(false);
      }
    }
    fetchLocationsData();
  }, [page]);

  // Resident verilerini fetch et
  const handleExpand = async (loc) => {
    if (expanded === loc.id) {
      setExpanded(null);
      return;
    }
    setExpanded(loc.id);

    // Eğer zaten fetch edilmişse tekrar fetch etme
    if (residentsData[loc.id]) return;

    try {
      const residentPromises = loc.residents.map(url => getCharacterByUrl(url));
      const residentResults = await Promise.all(residentPromises);
      setResidentsData(prev => ({ ...prev, [loc.id]: residentResults }));
    } catch {
      console.error("Failed to fetch residents");
    }
  };

  if (loading) return <p className="p-6 text-center text-xl">Loading locations...</p>;
  if (error) return <p className="p-6 text-center text-red-500 text-xl">{error}</p>;

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-4xl font-bold mb-8 text-center text-green-400">Locations</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-xl transition cursor-pointer"
            onClick={() => handleExpand(loc)}
          >
            <h3 className="font-bold text-lg mb-2 text-white">{loc.name}</h3>
            <p className="text-gray-300 mb-1">Type: {loc.type}</p>
            <p className="text-gray-300 mb-2">Dimension: {loc.dimension}</p>

            {expanded === loc.id && (
              <div className="mt-2 border-t border-gray-300 dark:border-gray-600 pt-2">
                <h4 className="font-semibold text-white mb-2">Residents</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {residentsData[loc.id]?.length === 0 && <p className="text-gray-300">No residents</p>}
                  {residentsData[loc.id]?.map(res => (
                    <div key={res.id} className="text-center">
                      <img src={res.image} alt={res.name} className="w-20 h-20 rounded-full mx-auto mb-1"/>
                      <p className="text-sm text-gray-300">{res.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-10 max-w-md mx-auto">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-6 py-3 bg-green-400 text-white font-semibold rounded-lg hover:bg-green-500 transition"
        >
          Previous
        </button>

        <span className="font-bold text-lg flex items-center text-white">Page {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-6 py-3 bg-green-400 text-white font-semibold rounded-lg hover:bg-green-500 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Locations;
