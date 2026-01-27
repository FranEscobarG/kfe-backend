import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import '../assets/styles/Auth.css';

const Registro = () => {
    const [userData, setUserData] = useState({ 
        username: '', 
        password: '', 
        role: 'empleado' 
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', userData);
            await Swal.fire({
                icon: 'success',
                title: 'Usuario Creado',
                text: res.data.message,
                confirmButtonColor: '#2563eb'
            });
            navigate('/'); // Redirigir al login
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'No se pudo registrar',
                text: error.response?.data?.message || "Intente de nuevo",
                confirmButtonColor: '#2563eb'
            });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>KFE</h1>
                    <p>Crear nueva cuenta</p>
                </div>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nombre de Usuario</label>
                        <input type="text" name="username" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input type="password" name="password" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Rol del Usuario</label>
                        <select name="role" value={userData.role} onChange={handleChange}>
                            <option value="empleado">Empleado</option>
                            <option value="admin">Administrador</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-auth">Registrar Usuario</button>
                </form>
                <div className="auth-footer">
                    ¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link>
                </div>
            </div>
        </div>
    );
};

export default Registro;