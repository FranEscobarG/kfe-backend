import { BrowserRouter, Route, Routes } from "react-router-dom";
import Venta from "../pages/Venta";
import Inventario from "../pages/Inventario";
import Dashboard from "../pages/Dashboard";
import Registro from "../pages/Registro";
import Login from "../pages/Login";
import { useEffect, useState } from "react";

function App() {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
    }, []); 

    return ( 
        <BrowserRouter>
            <Routes>
                <Route path="/vender" element={<Venta />} />
                <Route path="/inventario" element={<Inventario />} />
                <Route path="/" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                {user?.role === "admin" && (
                    <Route path="/dashboard" element={<Dashboard />} />
                )}
                {user?.role != "admin" && (
                    <Route path="/dashboard" element={<Login />} />
                )}
            </Routes>
        </BrowserRouter>
     );
}

export default App;