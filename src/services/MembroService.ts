import Membro from "../models/Membro.js";
import { carregarArquivo, salvarArquivo } from "../utils.js";

const CAMINHO = "./src/data/membros.json";

export default class MembroService {
    private membros: Membro[];

    constructor() {
        this.membros = carregarArquivo(CAMINHO).map(
            (m: any) => new Membro(m.nome, m.telefone, m.matricula, m.endereco)
        );
    }

    listar() { return this.membros; }

    adicionar(membro: Membro) {
        this.membros.push(membro);
        salvarArquivo(CAMINHO, this.membros);
    }

    remover(matricula: string) {
        this.membros = this.membros.filter(m => m.matricula !== matricula);
        salvarArquivo(CAMINHO, this.membros);
    }
}
