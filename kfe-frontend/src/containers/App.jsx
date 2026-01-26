import { BrowserRouter, Route, Routes } from "react-router-dom";
import Venta from "../pages/Venta";
import Dashboard from "../pages/Dashboard";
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