import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../api/ProyectosApi";
import { decodificarToken } from "../utils/jwUtils";

function Login(){

    const[username,setUsername]=useState('')
    const[password,setPassword]=useState('')
    const[err,setErr]=useState('')

    const navigate = useNavigate()

    const {login} = useAuth();

    const manejarSubmit = async (e) =>{

        e.preventDefault();

        setErr('')

        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`,{
                method: 'POST', headers: {
                    'Content-Type': 'application/json'
                },
                body:JSON.stringify({username, password}),
            });

            if(!response.ok){

                throw new Error('Usuario o contraseña incorrectos')
            }

            const token = await response.text();

            const datosToken = decodificarToken(token);

            login(token, datosToken.rol);
            navigate('/proyectos')

        } catch (error) {
            setErr(error.message)
        }
    }

    return(

        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-header">
                    <span className="auth-eyebrow">KrakeDev · Acceso</span>
                    <h1>Iniciar Sesión</h1>
                </div>

                <form onSubmit={manejarSubmit} className="auth-form">

                    <div className="form-group">
                        <label htmlFor="username">Usuario</label>
                        <input
                              id="username"
                              type="text"
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                              id="password"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                        />
                    </div>

                    {err && <p className="auth-error">{err}</p>}

                    <button type="submit" className="auth-button">Ingresar</button>

                </form>

            </div>
        </div>

    );
}

export default Login;