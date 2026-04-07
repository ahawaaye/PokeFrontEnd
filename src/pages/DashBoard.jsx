import { useEffect, useState } from "react";
import { getPokemonList } from "../services/api";
import PokemonList from "../components/PokemonList";
import SearchBar from "../components/SearchBar";

export default function DashBoard() {
    const [pokemon, setPokemon] = useState([]);
    const [filtered, setFiltered] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getPokemonList();
            setPokemon(data);
            setFiltered(data);
        };
        fetchData();
    }, []);

    const handleSearch = (value) => {
        const result = pokemon.filter(p =>
            p.name.toLowerCase().includes(value.toLowerCase())
        );
        setFiltered(result);
    };

    return (
        <div>
            <h1>Pokemon Dashboard</h1>
            <SearchBar onSearch={handleSearch} />
            <PokemonList pokemon={filtered} />
        </div>
    );
}
