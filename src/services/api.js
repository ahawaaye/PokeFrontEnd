import axios from "axios";

const API = "https://pokeapi.co/api/v2";

export const getPokemonList = async () => {
    const res = await axios.get(`${API}/pokemon?limit=100`);
    return res.data.results;
};

export const getPokemon = async (name) => {
    const res = await axios.get(`${API}/pokemon/${name}`);
    return res.data;
};