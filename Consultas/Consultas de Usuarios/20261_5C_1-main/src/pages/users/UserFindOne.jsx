import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../../components/Button";

function UserFindOne() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const getUserById = async () => {
        try {
            const response = await fetch(`https://fakestoreapi.com/users/${id}`);
            const data = await response.json();
            setUser(data);
        } catch (error) {
            console.error("Error al obtener el usuario:", error);
        }
    };
    useEffect(() => {
        getUserById();
    }, [id]);
    if (!user) {
        return <div>Cargando informacion del usuario...</div>;
    }

    return (
        <div style={{ padding: "20px", border: "1px solid #ccc", margin: "20px", borderRadius: "8px" }}>
            <h2>Detalles del Usuario</h2>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Nombre completo:</strong> {user.name?.firstname} {user.name?.lastname}</p>
            <p><strong>Teléfono:</strong> {user.phone}</p>
            
            <Button
                text="Volver a la lista"
                type="secondary"
                action={() => navigate("/users")}
            />
        </div>
    );
}

export default UserFindOne;