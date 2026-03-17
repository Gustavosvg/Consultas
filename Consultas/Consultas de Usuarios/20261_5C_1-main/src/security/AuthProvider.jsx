import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";


function AuthProvider({children}){
    const [session, setSession] = useState(null)
    
    useEffect(()=>{
        const session = localStorage.getItem("session")
        if(session){
            setSession(JSON.parse(session))
        }
    },[])


        const login = async (username, password) => {
        try {
            const response = await fetch('https://fakestoreapi.com/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            if (response.ok) {
                const data = await response.json();
                setSession({ username: username, token: data.token });
                localStorage.setItem("session", JSON.stringify({ username: username, token: data.token }));
                return true;
            } else {
                console.error("Credenciales inválidas");
                return false;
            }
        } catch (error) {
            console.error("Error al conectar con el API:", error);
            return false;
        }
    }

    const logout = () => {
        localStorage.removeItem("session")
        setSession(null)
    }

    return (
        <AuthContext.Provider value={{session, login, logout, 
        isLoggedIn: !!session}}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;

