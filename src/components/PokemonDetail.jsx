import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPokemon } from "../services/api";

export default function PokemonDetail() {
  const { name } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await getPokemon(name);
      setData(res);
    }
    load();
  }, [name]);

  if (!data) return <p style={{ color: "white" }}>Loading...</p>;

  const price = (data.stats[0].base_stat * 0.12).toFixed(2);
  const change = (data.weight % 10 - 5).toFixed(2);

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1 style={{ textTransform: "capitalize" }}>{data.name}</h1>

      <img
        src={data.sprites.other["official-artwork"].front_default}
        alt={data.name}
        width="200"
      />

      <h2>Crypto Price</h2>
      <p>Price: ${price}</p>
      <p style={{ color: change >= 0 ? "lightgreen" : "salmon" }}>
        {change >= 0 ? "+" : ""}{change}% today
      </p>

      <h2>Stats</h2>
      {data.stats.map((s) => (
        <p key={s.stat.name}>
          {s.stat.name}: {s.base_stat}
        </p>
      ))}
    </div>
  );
}
