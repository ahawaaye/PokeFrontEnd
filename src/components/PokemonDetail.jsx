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

  if (!data) {
    return (
      <p style={{ color: "white", textAlign: "center", marginTop: "40px" }}>
        Loading...
      </p>
    );
  }

  // Fake crypto price logic (you can change this later)
  const price = (data.stats[0].base_stat * 0.12).toFixed(2);
  const change = (data.weight % 10 - 5).toFixed(2);

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        background: "#fff",
        border: "6px solid #6c5ce7",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 0 0 6px #a29bfe",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "22px",
          marginBottom: "20px",
          textTransform: "capitalize",
          color: "#6c5ce7",
        }}
      >
        {data.name}
      </h1>

      <img
        src={data.sprites.other["official-artwork"].front_default}
        alt={data.name}
        width="200"
        style={{ imageRendering: "pixelated" }}
      />

      <h2 style={{ marginTop: "20px", color: "#6c5ce7" }}>Crypto Price</h2>
      <p>Price: ${price}</p>
      <p style={{ color: change >= 0 ? "lightgreen" : "salmon" }}>
        {change >= 0 ? "+" : ""}
        {change}% today
      </p>

      <h2 style={{ marginTop: "20px", color: "#6c5ce7" }}>Stats</h2>
      <div
        style={{
          background: "#f1f2f6",
          padding: "10px",
          borderRadius: "10px",
          border: "3px solid #dfe4ea",
          marginTop: "10px",
          textAlign: "left",
        }}
      >
        {data.stats.map((s) => (
          <p key={s.stat.name} style={{ margin: "6px 0" }}>
            <strong>{s.stat.name}:</strong> {s.base_stat}
          </p>
        ))}
      </div>
    </div>
  );
}
