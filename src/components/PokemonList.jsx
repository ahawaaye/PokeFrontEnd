import { useEffect, useState } from "react";
import { getPokemonList } from "../services/api";
import PokemonCard from "./PokemonCard";

export default function PokemonList() {
  const [pokemon, setPokemon] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    async function loadData() {
      const list = await getPokemonList();
      setPokemon(list);
    }
    loadData();
  }, []);

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name)
        ? prev.filter((f) => f !== name)
        : [...prev, name]
    );
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: "15px",
        padding: "20px",
      }}
    >
      {pokemon.map((p) => (
        <PokemonCard
          key={p.name}
          name={p.name}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
