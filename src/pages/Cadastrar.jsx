import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastrar() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [nome, setNome] = useState("");

    const navigate = useNavigate();

    const fazerCadastro = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:3000/usuarios", {
                nome,
                email,
                senha
            });

            alert("Cadastro realizado com sucesso!");

            navigate("/");

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <form onSubmit={fazerCadastro}>
            <h1>To-Do App</h1>
            <h3>Faça seu Cadastro</h3>

            <label>Nome:</label>
            <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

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

            <button type="submit">Cadastrar</button>
            <button
                type="button"
                onClick={() => navigate("/")}
            >
                Voltar para o login
            </button>
        </form>
    );
}

export default Cadastrar;