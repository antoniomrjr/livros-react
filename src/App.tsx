import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LivroLista from './pages/LivroLista';
import LivroDados from './pages/LivroDados';

require('bootstrap/dist/css/bootstrap.min.css');

export default function App() {
    return (
        <BrowserRouter>
            {/* Barra de navegação superior */}
            <nav className="navbar navbar-dark bg-dark px-4">
                <span className="navbar-brand">Livros React</span>
                <div>
                    <Link className="btn btn-outline-light me-2" to="/lista">Lista de Livros</Link>
                    <Link className="btn btn-outline-light" to="/dados">Novo Livro</Link>
                </div>
            </nav>

            {/* Definição das rotas da aplicação */}
            <Routes>
                <Route path="/lista" element={<LivroLista />} />
                <Route path="/dados" element={<LivroDados />} />
                {/* Redireciona a raiz para a lista */}
                <Route path="*" element={<LivroLista />} />
            </Routes>
        </BrowserRouter>
    );
}