import { useEffect, useState } from "react";
import { getCharacters } from "../services/rickAndMorty";
import { Link } from "react-router-dom";

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCharacters() {
      try {
        setLoading(true);
        const data = await getCharacters(page, search);
        setCharacters(data.results);
        setError(null);
      } catch {
        setError("Failed to load characters.");
      } finally {
        setLoading(false);
      }
    }
    fetchCharacters();
  }, [page, search]);

  if (loading) return <p className="p-6 text-center text-xl">Loading characters...</p>;
  if (error) return <p className="p-6 text-center text-red-500 text-xl">{error}</p>;

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-4xl font-bold mb-8 text-center text-green-400">Characters</h2>

      <input
        type="text"
        placeholder="Search characters..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-8 p-3 border rounded-lg w-full md:w-1/2 block mx-auto focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {characters.map((char) => (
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
            <div className="p-4 text-center">
              <h3 className="font-bold text-lg mb-1 text-white">{char.name}</h3>
              <p className="text-sm text-gray-300">{char.species}</p>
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

export default Characters;
