import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../api/ProyectosApi";

function TareaForm(){

    const [descripcion, setDescripcion] = useState('');
    const [fechaInicio, setFechaInicio] = useState('');
    const [fechaLimite, setFechaLimite] = useState('');
    const [costoEstimado, setCostoEstimado] = useState('');
    const [prioridad, setPrioridad] = useState('ALTA');
    const [proyectoId, setProyectoId] = useState('');
    const [empleadoId, setEmpleadoId] = useState('');
    const [proyectos, setProyectos] = useState([]);
    const [empleados, setEmpleados] = useState([]);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const {token, rol} = useAuth();

    useEffect(() => {

        const cargarDatos = async () => {
            try {
                const [respProyectos, respEmpleados] = await Promise.all([
                    fetch(`${API_BASE_URL}/proyectos/`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    }),
                    fetch(`${API_BASE_URL}/empleados/`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                ]);

                if(respProyectos.ok){
                    setProyectos(await respProyectos.json());
                }

                if(respEmpleados.ok){
                    setEmpleados(await respEmpleados.json());
                }
            } catch (err) {
                console.error('No se pudieron cargar los datos para el formulario');
            }
        };

        cargarDatos();

    }, [token]);

    const manejarSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setMensaje('');

        try {
            const response = await fetch(`${API_BASE_URL}/tareas/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    descripcion,
                    fechaInicio,
                    fechaLimite,
                    costoEstimado: Number(costoEstimado),
                    prioridad,
                    proyecto: { id: Number(proyectoId) },
                    empleados: empleadoId ? [{ id: Number(empleadoId) }] : []
                }),
            });

            if(response.status === 403){
                throw new Error('403 Forbidden: no tienes permisos para crear tareas');
            }

            if(response.status === 400){
                const datosError = await response.json();
                throw new Error(datosError.error || 'Prioridad no válida');
            }

            if(!response.ok){
                throw new Error('No se pudo crear la tarea');
            }

            setMensaje('Tarea creada con éxito.');
            setDescripcion('');
            setFechaInicio('');
            setFechaLimite('');
            setCostoEstimado('');
            setEmpleadoId('');

        } catch (err) {
            setError(err.message);
        }
    }

    if(rol !== "ADMIN"){
        return <p className="auth-error">Solo un ADMIN puede crear tareas.</p>;
    }

    return(

        <form onSubmit={manejarSubmit} className="auth-form">

            <h3>Crear Tarea</h3>

            <div className="form-group">
                <label htmlFor="proyectoId">Proyecto</label>
                <select
                      id="proyectoId"
                      value={proyectoId}
                      onChange={(e) => setProyectoId(e.target.value)}
                      required
                >
                    <option value="">Selecciona un proyecto</option>
                    {proyectos.map((p) => (
                        <option key={p.id} value={p.id}>{p.nombre}</option>
                    ))}
                </select>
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
                <label htmlFor="empleadoId">Persona Encargada</label>
                <select
                      id="empleadoId"
                      value={empleadoId}
                      onChange={(e) => setEmpleadoId(e.target.value)}
                >
                    <option value="">Sin asignar</option>
                    {empleados.map((emp) => (
                        <option key={emp.id} value={emp.id}>{emp.nombre}</option>
                    ))}
                </select>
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

            <div className="form-group">
                <label htmlFor="fechaLimite">Fecha Límite</label>
                <input
                      id="fechaLimite"
                      type="date"
                      value={fechaLimite}
                      onChange={(e) => setFechaLimite(e.target.value)}
                      required
                />
            </div>

            <div className="form-group">
                <label htmlFor="costoEstimado">Costo Estimado</label>
                <input
                      id="costoEstimado"
                      type="number"
                      step="0.01"
                      value={costoEstimado}
                      onChange={(e) => setCostoEstimado(e.target.value)}
                      required
                />
            </div>

            <div className="form-group">
                <label htmlFor="prioridad">Prioridad</label>
                <select
                      id="prioridad"
                      value={prioridad}
                      onChange={(e) => setPrioridad(e.target.value)}
                >
                    <option value="ALTA">ALTA</option>
                    <option value="MEDIA">MEDIA</option>
                    <option value="BAJA">BAJA</option>
                </select>
            </div>

            {error && <p className="auth-error">{error}</p>}
            {mensaje && <p className="auth-success">{mensaje}</p>}

            <button type="submit" className="auth-button">Crear Tarea</button>

        </form>

    );
}

export default TareaForm;