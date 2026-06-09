import { Livro } from '../model/Livro';

// Interface para compatibilizar o tipo Livro com o formato retornado pelo MongoDB
interface LivroMongo {
    _id: string | null;
    codEditora: number;
    titulo: string;
    resumo: string;
    autores: string[];
}

// Endereço base do servidor Express
const baseURL = 'http://localhost:3030/livros';

export class ControleLivros {

    // Busca todos os livros no servidor via GET e mapeia para o tipo Livro
    async obterLivros(): Promise<Livro[]> {
        const resposta = await fetch(baseURL, { method: 'GET' });
        const dados: LivroMongo[] = await resposta.json();
        return dados.map(item => {
            const livro = new Livro();
            livro.codigo = item._id || '';
            livro.codEditora = item.codEditora;
            livro.titulo = item.titulo;
            livro.resumo = item.resumo;
            livro.autores = item.autores;
            return livro;
        });
    }

    // Exclui um livro pelo código (_id) via DELETE
    async excluir(codigo: string): Promise<boolean> {
        const resposta = await fetch(`${baseURL}/${codigo}`, { method: 'DELETE' });
        return resposta.ok;
    }

    // Inclui um novo livro via POST convertendo para o formato LivroMongo
    async incluir(livro: Livro): Promise<boolean> {
        const livroMongo: LivroMongo = {
            _id: null,
            codEditora: livro.codEditora,
            titulo: livro.titulo,
            resumo: livro.resumo,
            autores: livro.autores
        };
        const resposta = await fetch(baseURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Converte o objeto para texto JSON antes de enviar
            body: JSON.stringify(livroMongo)
        });
        return resposta.ok;
    }
}