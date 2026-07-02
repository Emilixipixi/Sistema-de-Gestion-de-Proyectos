import { useAuth } from "../context/AuthContext";
import {Navigate,Outlet} from 'react-router-dom'

function ProtectedRoute({ soloAdmin }){

    const{token, rol} = useAuth();

    if(!token){

        return <Navigate to = "/login" replace/>;

    }

    if(soloAdmin && rol !== "ADMIN"){

        return <Navigate to = "/proyectos" replace/>;

    }

    return<Outlet/>

}

export default ProtectedRoute;