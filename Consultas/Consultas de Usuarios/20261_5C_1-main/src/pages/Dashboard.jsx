import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";

function Dashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={{ padding: "20px" }}>
            <h1>Dashboard</h1>
            <p>¡Bienvenido al panel de control!</p>
            
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button 
                    onClick={() => navigate("/users")}
                    style={{ padding: "10px", backgroundColor: "#96bde6", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
                >
                    Ir a la tabla de Usuarios
                </button>
                
                <button 
                    onClick={logout}
                    style={{ padding: "10px", backgroundColor: "#09d54d", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Dashboard;