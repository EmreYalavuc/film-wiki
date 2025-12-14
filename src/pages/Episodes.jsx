import { useEffect, useState } from "react";
import { getEpisodes } from "../services/rickAndMorty";
import { Link } from "react-router-dom";

function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEpisodes() {
      try {
        setLoading(true);
        const data = await getEpisodes(page);
        setEpisodes(data.results);
        setError(null);
      } catch (err) {
        setError("Failed to load episodes.");
      } finally {
        setLoading(false);
      }
    }

    fetchEpisodes();
  }, [page]);

  if (loading) return <p className="p-6">Loading episodes...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Episodes</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {episodes.map((ep) => (
          <Link
            key={ep.id}
            to={`/episodes/${ep.id}`}
            className="border rounded-lg p-4 hover:shadow-xl hover:scale-105 transition transform duration-200 bg-white dark:bg-gray-800"
          >
            <h3 className="font-bold text-lg mb-1">{ep.episode}</h3>
            <p className="text-gray-600 dark:text-gray-300">{ep.name}</p>
            <p className="text-sm mt-2">Air Date: {ep.air_date}</p>
          </Link>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Previous
        </button>

        <span className="font-semibold">Page {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Episodes;
