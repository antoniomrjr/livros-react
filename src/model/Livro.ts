export class Livro {
    // _id do MongoDB é uma string (ObjectId), por isso codigo deve ser String
    codigo: string;
    codEditora: number;
    titulo: string;
    resumo: string;
    autores: string[];

    constructor() {
        // Inicializa como texto vazio para compatibilizar com o ObjectId do MongoDB
        this.codigo = '';
        this.codEditora = 0;
        this.titulo = '';
        this.resumo = '';
        this.autores = [];
    }
}