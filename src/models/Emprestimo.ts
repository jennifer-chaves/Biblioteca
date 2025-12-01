export default class Emprestimo {
    public dataEmprestimo: Date;
    public dataDevolucao: Date | null;

    constructor(public isbn: string, public matricula: string) {
        this.dataEmprestimo = new Date();
        this.dataDevolucao = null;
    }

    devolver() {
        this.dataDevolucao = new Date();
    }
}

