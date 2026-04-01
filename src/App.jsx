import { Routes, Route}  from "react-router-dom";
import DashBoard from "./pages/DashBoard.jsx"
import PokemonDetail from "./pages/PokemonDetail.jsx"

export default function App(){
    return(
        <Routes>
            <Route path="/" element={<DashBoard />}/>
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
    );
}
