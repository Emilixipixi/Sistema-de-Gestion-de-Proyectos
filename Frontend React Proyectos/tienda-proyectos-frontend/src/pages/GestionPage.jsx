import { useState } from "react";
import Navbar from "../components/Navbar";
import ProyectoForm from "../components/ProyectoForm";
import TareaForm from "../components/TareaForm";
import ProyectosTable from "../components/ProyectosTable";

function GestionPage(){

    const [recargar, setRecargar] = useState(0);

    const manejarProyectoCreado = () => {
        setRecargar((valor) => valor + 1);
    }

    return(

        <div className="page-container">
            <Navbar />
            <h1>Gestionar Proyectos y Tareas</h1>

            <div className="gestion-grid">
                <ProyectoForm onCreado={manejarProyectoCreado} />
                <TareaForm />
            </div>

            <ProyectosTable recargar={recargar} />
        </div>

    );
}

export default GestionPage;