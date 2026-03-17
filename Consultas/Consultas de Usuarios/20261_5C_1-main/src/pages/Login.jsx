import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (username === "") {
        alert("Username is required");
        return;
    }
    if (password === "") {
        alert("Password is required");
        return;
    }

    const isLogged = await login(username, password);

    if (isLogged) {
      navigate("/users"); 
    } else {
      alert("Credenciales inválidas");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <div>
        <input
          type="text"
          placeholder="Username"
          onChange={(event) => setUsername(event.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="Password"
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <Button text="Login" action={handleLogin} type="primary" />
    </div>
  );
}

export default Login;