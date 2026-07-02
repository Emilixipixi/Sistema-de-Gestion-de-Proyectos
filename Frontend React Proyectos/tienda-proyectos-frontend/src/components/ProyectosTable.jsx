import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../api/ProyectosApi";

function ProyectosTable({ recargar }){

    const [proyectos, setProyectos] = useState([]);
    const [tareas, setTareas] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);
    const [editandoId, setEditandoId] = useState(null);
    const [datosEdicion, setDatosEdicion] = useState({ nombre: '', descripcion: '', fechaInicio: '' });
    const [recargaInterna, setRecargaInterna] = useState(0);

    const {token, rol} = useAuth();

    useEffect(() => {

        const cargarDatos = async () => {

            setCargando(true);

            try {
                const [respProyectos, respTareas] = await Promise.all([
                    fetch(`${API_BASE_URL}/proyectos/`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    }),
                    fetch(`${API_BASE_URL}/tareas/`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                ]);

                if(!respProyectos.ok){
                    throw new Error('No se pudieron cargar los proyectos');
                }

                const datosProyectos = await respProyectos.json();
                const datosTareas = respTareas.ok ? await respTareas.json() : [];

                setProyectos(datosProyectos);
                setTareas(datosTareas);
                setError('');

            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        cargarDatos();

    }, [token, recargar, recargaInterna]);

    const obtenerInfoTarea = (proyectoId) => {
        const tareaRelacionada = tareas.find((t) => t.proyecto && t.proyecto.id === proyectoId);

        if(!tareaRelacionada){
            return { encargado: '—', fechaLimite: '—' };
        }

        const encargado = (tareaRelacionada.empleados && tareaRelacionada.empleados.length > 0)
            ? tareaRelacionada.empleados[0].nombre
            : '—';

        return {
            encargado,
            fechaLimite: tareaRelacionada.fechaLimite || '—'
        };
    };

    const iniciarEdicion = (proyecto) => {
        setEditandoId(proyecto.id);
        setDatosEdicion({
            nombre: proyecto.nombre,
            descripcion: proyecto.descripcion || '',
            fechaInicio: proyecto.fechaInicio
        });
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
    };







    const guardarEdicion = async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/proyectos/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(datosEdicion)
            });

            if(!response.ok){
                throw new Error('No se pudo actualizar el proyecto');
            }

            setEditandoId(null);
            setRecargaInterna((valor) => valor + 1);

        } catch (err) {
            setError(err.message);
        }
    };





    
    const eliminarProyecto = async (id) => {
        const confirmar = window.confirm('¿Seguro que deseas eliminar este proyecto?');
        if(!confirmar) return;

        try {
            const response = await fetch(`${API_BASE_URL}/proyectos/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if(!response.ok){
                throw new Error('No se pudo eliminar el proyecto');
            }

            setRecargaInterna((valor) => valor + 1);

        } catch (err) {
            setError(err.message);
        }
    };

    if(cargando) return <p>Cargando proyectos...</p>;
    if(error) return <p className="auth-error">{error}</p>;

    return(

        <table className="tabla-proyectos">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Fecha Inicio</th>
                    <th>Persona Encargada</th>
                    <th>Fecha Límite</th>
                    {rol === "ADMIN" && <th>Acciones</th>}
                </tr>
            </thead>
            <tbody>
                {proyectos.length === 0 ? (
                    <tr>
                        <td colSpan="7">No hay proyectos registrados.</td>
                    </tr>
                ) : (
                    proyectos.map((p) => {

                        const { encargado, fechaLimite } = obtenerInfoTarea(p.id);
                        const enEdicion = editandoId === p.id;

                        return (
                            <tr key={p.id}>
                                <td>{p.id}</td>

                                {enEdicion ? (
                                    <>
                                        <td>
                                            <input
                                                className="edit-input"
                                                type="text"
                                                value={datosEdicion.nombre}
                                                onChange={(e) => setDatosEdicion({ ...datosEdicion, nombre: e.target.value })}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                className="edit-input"
                                                type="text"
                                                value={datosEdicion.descripcion}
                                                onChange={(e) => setDatosEdicion({ ...datosEdicion, descripcion: e.target.value })}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                className="edit-input"
                                                type="date"
                                                value={datosEdicion.fechaInicio}
                                                onChange={(e) => setDatosEdicion({ ...datosEdicion, fechaInicio: e.target.value })}
                                            />
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td>{p.nombre}</td>
                                        <td>{p.descripcion}</td>
                                        <td>{p.fechaInicio}</td>
                                    </>
                                )}

                                <td>{encargado}</td>
                                <td>{fechaLimite}</td>

                                {rol === "ADMIN" && (
                                    <td className="acciones-celda">
                                        {enEdicion ? (
                                            <>
                                                <button className="btn-guardar" onClick={() => guardarEdicion(p.id)}>Guardar</button>
                                                <button className="btn-cancelar" onClick={cancelarEdicion}>Cancelar</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className="btn-editar" onClick={() => iniciarEdicion(p)}>Editar</button>
                                                <button className="btn-eliminar" onClick={() => eliminarProyecto(p.id)}>Eliminar</button>
                                            </>
                                        )}
                                    </td>
                                )}
                            </tr>
                        );
                    })
                )}
            </tbody>
        </table>

    );
}

export default ProyectosTable;