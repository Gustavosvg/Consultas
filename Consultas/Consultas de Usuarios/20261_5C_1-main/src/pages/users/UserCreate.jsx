import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Swal from "sweetalert2";

function UserCreate() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !username || !password) {
            Swal.fire("Error", "Todos los campos son obligatorios", "warning");
            return;
        }
        try {
            const response = await fetch('https://fakestoreapi.com/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    username: username,
                    password: password,
                    name: {
                        firstname: "Nuevo",
                        lastname: "Usuario"
                    },
                    address: {
                        city: "kilcoole",
                        street: "7835 new road",
                        number: 3,
                        zipcode: "12926-3874",
                        geolocation: {
                            lat: "-37.3159",
                            long: "81.1496"
                        }
                    },
                    phone: "1-570-236-7033"
                })
            });

            if (response.ok) {
                const data = await response.json();
                Swal.fire("¡Éxito!", `Usuario creado con el ID: ${data.id}`, "success");
                navigate("/users");
            } else {
                Swal.fire("Error", "No se pudo crear el usuario", "error");
            }
        } catch (error) {
            console.error("Error al crear:", error);
            Swal.fire("Error", "Fallo la conexión", "error");
        }
    };

    return (
        <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
            <h2>Crear Nuevo Usuario</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <input 
                    type="email" 
                    placeholder="Correo electrónico" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ padding: "10px" }}
                />
                <input 
                    type="text" 
                    placeholder="Nombre de usuario" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ padding: "10px" }}
                />
                <input 
                    type="password" 
                    placeholder="Contraseña" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ padding: "10px" }}
                />
                <Button text="Guardar Usuario" type="primary" action={() => {}} />
                <Button text="Cancelar" type="secondary" action={() => navigate("/users")} />
            </form>
        </div>
    );
}

export default UserCreate;