import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Livro } from '../model/Livro';
import { ControleLivros } from '../controle/ControleLivros';

// Instância do controlador de livros
const controleLivros = new ControleLivros();

export default function LivroLista() {
    const [livros, setLivros] = useState<Livro[]>([]);
    const [carregado, setCarregado] = useState(false);
    const navigate = useNavigate();

    // Busca os livros no servidor ao carregar a página
    useEffect(() => {
        controleLivros.obterLivros().then(lista => {
            setLivros(lista);
        });
    }, [carregado]);

    // Exclui o livro e recarrega a lista ao final
    const excluir = (codigo: string) => {
        controleLivros.excluir(codigo).then(() => {
            setCarregado(false);
        });
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Lista de Livros</h2>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Título</th>
                        <th>Resumo</th>
                        <th>Autores</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro, index) => (
                        // index como key pois o codigo é textual
                        <tr key={index}>
                            <td>
                                {livro.titulo}
                                <button
                                    className="btn btn-danger btn-sm ms-2"
                                    onClick={() => excluir(livro.codigo)}
                                >
                                    Excluir
                                </button>
                            </td>
                            <td>{livro.resumo}</td>
                            <td>
                                <ul className="mb-0">
                                    {livro.autores.map((autor, i) => (
                                        <li key={i}>{autor}</li>
                                    ))}
                                </ul>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button
                className="btn btn-primary"
                onClick={() => navigate('/dados')}
            >
                Novo Livro
            </button>
        </div>
    );
}