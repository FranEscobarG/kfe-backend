import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../api/axios';
import '../assets/styles/Auth.css';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', credentials);
            // Guardar token y datos del usuario
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            
            Swal.fire({
                icon: 'success',
                title: '¡Bienvenido!',
                text: res.data.message,
                timer: 2000,
                showConfirmButton: false
            });
            navigate('/vender'); 
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error de acceso',
                text: error.response?.data?.message || "Credenciales inválidas",
                confirmButtonColor: '#2563eb'
            });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>KFE</h1>
                    <p>Bienvenido de nuevo</p>
                </div>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Usuario</label>
                        <input type="text" name="username" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input type="password" name="password" onChange={handleChange} required />
                    </div>
                    <button type="submit" className="btn-auth">Entrar al Sistema</button>
                </form>
                <div className="auth-footer">
                    ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;