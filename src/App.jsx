import NavBar from "./components/NavBar";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </div>
  );
}

export default App;
