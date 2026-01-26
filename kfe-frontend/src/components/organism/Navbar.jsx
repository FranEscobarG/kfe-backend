import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []); 

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h1 className="nav-logo">KFE</h1>
        <div className="nav-links">
          <Link to="/vender">Vender</Link>
          <Link to="/inventario">Inventario</Link>
          {user?.role === "admin" && (
            <Link to="/dashboard">Dashboard</Link>
          )}
        </div>
      </div>
      <button className="logout-btn">
        <Link className='btn-login' to="/">Iniciar Sesión</Link>
      </button>
    </nav>
  );
};

export default Navbar;
