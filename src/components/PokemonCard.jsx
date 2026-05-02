import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPokemon } from "../services/api";
import FavoriteButton from "./FavoriteButton";

export default function PokemonCard({ name, favorites, toggleFavorite }) {
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        try {
            const res = await getPokemon(name);
            setData(res);
        } catch (err) {
            console.error("Error loading pokemon:", err);
        }
    };

    // loading state
    if (!data) {
        return (
            <div style={{ padding: "10px", textAlign: "center" }}>
                <p>Loading...</p>
            </div>
        );
    }

    // crypto price + change (nu pas NA loading)
    const price = (data.stats[0].base_stat * 0.12).toFixed(2);
    const change = (data.weight % 10 - 5).toFixed(2);

    return (
        <div
            onClick={() => navigate(`/pokemon/${name}`)}
            style={{
                background: "#1e293b",
                padding: "15px",
                borderRadius: "12px",
                textAlign: "center",
                cursor: "pointer",
                transition: "0.2s",
            }}
        >
            <h3 style={{ textTransform: "capitalize" }}>
                {data.name}
            </h3>

            <img
                src={data.sprites.front_default}
                alt={data.name}
            />

            <p>HP: {data.stats[0].base_stat}</p>

            <p style={{ marginTop: "10px", fontSize: "14px" }}>
                Price: <strong>${price}</strong>
            </p>

            <p
                style={{
                    marginTop: "5px",
                    fontSize: "12px",
                    color: change >= 0 ? "lightgreen" : "salmon",
                }}
            >
                {change >= 0 ? "+" : ""}{change}% today
            </p>

            <FavoriteButton
                isFav={Array.isArray(favorites) && favorites.includes(name)}
                onClick={(e) => {
                    e.stopPropagation(); // prevents navigation when clicking star
                    toggleFavorite(name);
                }}
            />
        </div>
    );
}
