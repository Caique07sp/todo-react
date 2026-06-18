import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
    const [tarefas, setTarefas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/");
            return;
        }

        buscarTarefas();
    }, []);

    const criarTarefa = async (e) => {
        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:3000/tarefas",
                {
                    titulo,
                    descricao
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setTitulo("");
            setDescricao("");


            buscarTarefas();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const buscarTarefas = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:3000/tarefas",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTarefas(response.data);
            setLoading(false);

        } catch (error) {
            console.log(error.response?.data || error.message);
            setLoading(false);
        }
    };

    const concluirTarefa = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await axios.patch(
                `http://localhost:3000/tarefas/${id}/concluir`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            buscarTarefas();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const deletarTarefa = async (id) => {
        try {
            if (!window.confirm("Deseja realmente excluir esta tarefa?")) {
                return;
            }
            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:3000/tarefas/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            buscarTarefas();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const editarTarefa = async (id) => {
        try {

            const novoTitulo = prompt("Digite o novo título:");
            const novaDescricao = prompt("Digite a nova descrição:");

            if (!novoTitulo || !novaDescricao) {
                return;
            }

            const token = localStorage.getItem("token");

            await axios.put(
                `http://localhost:3000/tarefas/${id}`,
                {
                    titulo: novoTitulo,
                    descricao: novaDescricao
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            buscarTarefas();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };


    if (loading) {
        return <h2>Carregando...</h2>;
    }

    return (
        <div>
            <h1>Minhas Tarefas 📋</h1>



            {tarefas.length === 0 ? (
                <p>Nenhuma tarefa cadastrada.</p>
            ) : (
                tarefas.map((tarefa) => (
                    <div key={tarefa.id}>
                        <h3>{tarefa.titulo}</h3>
                        <p>{tarefa.descricao}</p>
                        <p>
                            {tarefa.status === "concluida"
                                ? "✅ Concluída"
                                : "⏳ Pendente"}
                        </p>
                        <hr />

                        {tarefa.status === "pendente" && (
                            <button onClick={() => concluirTarefa(tarefa.id)}>
                                Concluir
                            </button>
                        )}

                        <button onClick={() => deletarTarefa(tarefa.id)}>
                            Excluir
                        </button>

                        <button onClick={() => editarTarefa(tarefa.id)}>
                            Editar
                        </button>
                    </div>

                ))
            )}

            <form onSubmit={criarTarefa}>
                <input
                    type="text"
                    placeholder="Título"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <button>Criar tarefa</button>
            </form>


            <button onClick={logout}>
                Sair
            </button>
        </div>


    );
}

export default Home;