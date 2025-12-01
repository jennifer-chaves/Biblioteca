import Livro from "../models/Livro.js";
import { carregarArquivo, salvarArquivo } from "../utils.js";

const CAMINHO = "./src/data/livros.json";

export default class LivroService {
    private livros: Livro[];

    constructor() {
        this.livros = carregarArquivo(CAMINHO).map(
            (l: any) => new Livro(l.titulo, l.autor, l.isbn, l.ano)
        );
    }

    listar() { return this.livros; }

    adicionar(livro: Livro) {
        this.livros.push(livro);
        salvarArquivo(CAMINHO, this.livros);
    }

    remover(isbn: string) {
        this.livros = this.livros.filter(l => l.isbn !== isbn);
        salvarArquivo(CAMINHO, this.livros);
    }
}
