import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../api/ProyectosApi";

function Navbar(){

    const {token, rol, logout} = useAuth();
    const navigate = useNavigate();

    if(!token) return null;

    const manejarLogout = async () => {

        try {
            await fetch(`${API_BASE_URL}/auth/logout`,{
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
        } catch (err) {

            console.error('Error de red al intentar revocar el token: '+err);

        }

        logout();
        navigate('/login');
    }

    return(

        <nav className="navbar">
            <div className="navbar-links">
                <Link to="/proyectos">Ver Proyectos</Link>

                {rol === "ADMIN" && (
                    <Link to="/gestionar">Gestionar Proyectos</Link>
                )}
            </div>

            <button onClick={manejarLogout} className="navbar-logout">
                Cerrar Sesión
            </button>
        </nav>

    );
}

export default Navbar;