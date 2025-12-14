import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEpisode, getCharacterByUrl } from "../services/rickAndMorty";

function EpisodeDetail() {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEpisode() {
      try {
        setLoading(true);
        const data = await getEpisode(id);
        setEpisode(data);

        // Episode karakterlerini getir
        const chars = await Promise.all(
          data.characters.map((url) => getCharacterByUrl(url))
        );
        setCharacters(chars);

        setError(null);
      } catch {
        setError("Failed to load episode details.");
      } finally {
        setLoading(false);
      }
    }

    fetchEpisode();
  }, [id]);

  if (loading) return <p className="p-6 text-center text-xl">Loading episode...</p>;
  if (error) return <p className="p-6 text-center text-red-500 text-xl">{error}</p>;
  if (!episode) return null;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-yellow-400">
        {episode.episode} — {episode.name}
      </h2>
      <p className="text-center mb-6">Air Date: {episode.air_date}</p>
      <p className="text-center mb-8">Number of Characters: {characters.length}</p>

      <h3 className="text-2xl font-semibold mb-4 text-white">Characters</h3>
      {characters.length === 0 ? (
        <p className="text-gray-300">No characters</p>
      ) : (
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
        to="/episodes"
        className="inline-block mt-6 px-6 py-3 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
      >
        Back to Episodes
      </Link>
    </div>
  );
}

export default EpisodeDetail;
