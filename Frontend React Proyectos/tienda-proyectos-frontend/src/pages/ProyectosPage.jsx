import Navbar from "../components/Navbar";
import ProyectosTable from "../components/ProyectosTable";

function ProyectosPage(){

    return(

        <div className="page-container">
            <Navbar />
            <h1>Proyectos</h1>
            <ProyectosTable />
        </div>

    );
}

export default ProyectosPage;