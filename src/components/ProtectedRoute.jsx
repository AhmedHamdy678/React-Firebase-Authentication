import { useAuth } from "./context/AuthContext";
import { Navigate , useLocation} from "react-router-dom";

export default function ProtectedRoute({children}) {
    const location = useLocation();

    const { currentUser } = useAuth();
    if (!currentUser) {
        return <Navigate to="/login" state={{path: location.pathname}}/>;
    }
    return children;
}









