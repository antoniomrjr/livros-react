import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Livro } from '../model/Livro';
import { ControleLivros } from '../controle/ControleLivros';

// Instância do controlador de livros
const controleLivros = new ControleLivros();

export default function LivroDados() {
    const [livro, setLivro] = useState<Livro>(new Livro());
    const [autoresForm, setAutoresForm] = useState('');
    const navigate = useNavigate();

    const incluir = async () => {
        // Transforma cada linha digitada em um autor separado no array
        livro.autores = autoresForm.split('\n');

        // O código começa vazio pois o MongoDB vai gerar o _id automaticamente
        livro.codigo = '';

        // Aguarda a inclusão no servidor e só então navega para a lista
        await controleLivros.incluir(livro);
        navigate('/lista');
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Novo Livro</h2>
            <div className="mb-3">
                <label className="form-label">Título</label>
                <input
                    type="text"
                    className="form-control"
                    value={livro.titulo}
                    onChange={e => setLivro({ ...livro, titulo: e.target.value })}
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Resumo</label>
                <textarea
                    className="form-control"
                    value={livro.resumo}
                    onChange={e => setLivro({ ...livro, resumo: e.target.value })}
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Código da Editora</label>
                <input
                    type="number"
                    className="form-control"
                    value={livro.codEditora}
                    onChange={e => setLivro({ ...livro, codEditora: Number(e.target.value) })}
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Autores (um por linha)</label>
                <textarea
                    className="form-control"
                    value={autoresForm}
                    onChange={e => setAutoresForm(e.target.value)}
                />
            </div>
            <button className="btn btn-success" onClick={incluir}>
                Incluir
            </button>
        </div>
    );
}