import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCharacter } from "../services/rickAndMorty";

function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCharacter() {
      try {
        const data = await getCharacter(id);
        setCharacter(data);
      } catch {
        setError("Character not found.");
      } finally {
        setLoading(false);
      }
    }

    fetchCharacter();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 flex gap-6">
      <img
        src={character.image}
        alt={character.name}
        className="w-64 rounded"
      />

      <div>
        <h2 className="text-3xl font-bold mb-2">{character.name}</h2>
        <p>Status: {character.status}</p>
        <p>Species: {character.species}</p>
        <p>Gender: {character.gender}</p>
        <p>Origin: {character.origin.name}</p>
      </div>
    </div>
  );
}

export default CharacterDetail;
