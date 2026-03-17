import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Swal from "sweetalert2";

function UserList() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const getUsers = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/users');
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
        }
    }

    useEffect(() => {
        getUsers();
    }, []);
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: '¿Estas seguro?',
            text: `Vas a borrar al usuario con ID: ${id}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'rgb(51, 54, 221)',
            cancelButtonColor: '#9fd630',
            confirmButtonText: 'Sí, borrar',
            cancelButtonText: 'Cancelar'
        });
        if (result.isConfirmed) {
            try {
                const response = await fetch(`https://fakestoreapi.com/users/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    setUsers(users.filter(user => user.id !== id));
                    Swal.fire('¡Borrado!', 'El usuario ha sido eliminado.', 'success');
                } else {
                    Swal.fire('Error', 'Hubo un problema al borrar', 'error');
                }
            } catch (error) {
                console.error("Error al borrar:", error);
                Swal.fire('Error', 'Fallo la conexión con la API', 'error');
            }
        }
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Lista de usuarios</h1>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
                        <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>ID</th>
                        <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Username</th>
                        <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Email</th>
                        <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{user.id}</td>
                            <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{user.username}</td>
                            <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{user.email}</td>
                            <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                                <Button text="Ver" type="primary" action={() => navigate(`/users/${user.id}`)} />
                                <Button text="Borrar" type="secondary" action={() => handleDelete(user.id)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default UserList;