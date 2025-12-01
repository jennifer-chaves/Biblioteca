import Emprestimo from "../models/Emprestimo.js";
import { carregarArquivo, salvarArquivo } from "../utils.js";

const CAMINHO = "./src/data/emprestimos.json";

export default class EmprestimoService {
    private emprestimos: Emprestimo[];

    constructor() {
        this.emprestimos = carregarArquivo(CAMINHO).map((e: any) => {
            const emp = new Emprestimo(e.isbn, e.matricula);
            if (e.dataDevolucao) emp.devolver();
            return emp;
        });
    }

    listarAtivos() {
        return this.emprestimos.filter(e => e.dataDevolucao === null);
    }

    listarHistorico() {
        return this.emprestimos;
    }

    emprestar(isbn: string, matricula: string) {
        const emp = new Emprestimo(isbn, matricula);
        this.emprestimos.push(emp);
        salvarArquivo(CAMINHO, this.emprestimos);
    }

    devolver(isbn: string) {
        const emp = this.emprestimos.find(e => e.isbn === isbn && e.dataDevolucao === null);
        if (emp) emp.devolver();
        salvarArquivo(CAMINHO, this.emprestimos);
    }
}
