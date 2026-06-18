import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    const fazerLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/login", {
                email,
                senha
            });

            localStorage.setItem("token", response.data.token);

            navigate("/home");

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <form onSubmit={fazerLogin}>
            <h1>To-Do App</h1>
            <h3>Faça seu login</h3>

            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <label>Senha:</label>
            <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />

            <button type="submit">Entrar</button>
            <button
                type="button"
                onClick={() => navigate("/cadastro")}
            >
                Cadastrar
            </button>
        </form>
    );
}

export default Login;