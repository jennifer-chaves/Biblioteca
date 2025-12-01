export default class Pessoa {
    protected nome: string;
    protected telefone: string;

    constructor(nome: string, telefone: string) {
        this.nome = nome;
        this.telefone = telefone;
    }

    // POLIMORFISMO: método poderá ser sobrescrito em Membro
    apresentar(): string {
        return `Nome: ${this.nome} | Telefone: ${this.telefone}`;
    }
}
