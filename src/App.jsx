import { useEffect, useState } from "react";
import "./App.css";

const CharacterCard = ({ char }) => {
  return (
    <div className="character-card">
      <img src={char.image} alt={char.name} />
      <h3>{char.name}</h3>
      <p>Ki: {char.ki}</p>
      <small>{char.race}</small>
    </div>
  );
};

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dragonball-api.com/api/characters")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Personajes de Dragon Ball</h1>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="characters-grid">
          {characters.map((char) => (
            <CharacterCard key={char.id} char={char} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
