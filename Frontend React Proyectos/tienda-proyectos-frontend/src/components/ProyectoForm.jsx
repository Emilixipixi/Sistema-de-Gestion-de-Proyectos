import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../api/ProyectosApi";

function ProyectoForm({ onCreado }){

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [fechaInicio, setFechaInicio] = useState('');
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const {token, rol} = useAuth();

    const manejarSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setMensaje('');

        try {
            const response = await fetch(`${API_BASE_URL}/proyectos/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ nombre, descripcion, fechaInicio }),
            });

            if(response.status === 403){
                throw new Error('403 Forbidden: no tienes permisos para crear proyectos');
            }

            if(!response.ok){
                throw new Error('No se pudo crear el proyecto');
            }

            setMensaje('Proyecto creado con éxito.');
            setNombre('');
            setDescripcion('');
            setFechaInicio('');

            if(onCreado) onCreado();

        } catch (err) {
            setError(err.message);
        }
    }

    if(rol !== "ADMIN"){
        return <p className="auth-error">Solo un ADMIN puede registrar proyectos.</p>;
    }

    return(

        <form onSubmit={manejarSubmit} className="auth-form">

            <h3>Registrar Proyecto</h3>

            <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input
                      id="nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                />
            </div>

            <div className="form-group">
                <label htmlFor="descripcion">Descripción</label>
                <input
                      id="descripcion"
                      type="text"
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                      required
                />
            </div>

            <div className="form-group">
                <label htmlFor="fechaInicio">Fecha Inicio</label>
                <input
                      id="fechaInicio"
                      type="date"
                      value={fechaInicio}
                      onChange={(e) => setFechaInicio(e.target.value)}
                      required
                />
            </div>

            {error && <p className="auth-error">{error}</p>}
            {mensaje && <p className="auth-success">{mensaje}</p>}

            <button type="submit" className="auth-button">Crear Proyecto</button>

        </form>

    );
}

export default ProyectoForm;