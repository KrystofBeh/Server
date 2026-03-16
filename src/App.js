import Home from './pages/Home';
import Catalog from './pages/Katalog.js';
import Cart from './pages/Kosik.js';
import Navigation from './parts/Navigace.js';
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
    const [polozky, nastavPolozky] = useState([]);
    const [kosik, nastavKosik] = useState([]);

    return (
        <BrowserRouter>
            <div>
                <Navigation />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/kosik" element={<Cart/>} />
                    <Route path="/katalog" element={<Catalog/>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;