

import './App.css'
import React, { useState, useEffect } from "react";

export default function App() {
    const [pokemon, setPokemon] = useState("pikachu");
    const [price, setPrice] = useState('0');
    const [inputValue, setInputValue] = useState("");

    useEffect(() => {
        const randomPrice = Math.floor(Math.random() * 1000);
        setPrice(randomPrice);
    }, [pokemon]);

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleSearch = () => {
        setPokemon(inputValue);
    };

    return (
        <div>
            <h1>Pokemon Price Tracker</h1>
            <p>Current Pokemon: {pokemon}</p>
            <p>Current Price: {price}</p>

            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter pokemon name"
            />

            <button onClick={handleSearch}>
                Search
            </button>
        </div>
    );
}


