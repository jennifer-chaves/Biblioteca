import promptSync from "prompt-sync";
const input = promptSync();

import Livro from "./models/Livro.js";
import Membro from "./models/Membro.js";

import LivroService from "./services/LivroService.js";
import MembroService from "./services/MembroService.js";
import EmprestimoService from "./services/EmprestimoService.js";

const livroService = new LivroService();
const membroService = new MembroService();
const emprestimoService = new EmprestimoService();

function menu() {
    console.log(`
=== SISTEMA DE BIBLIOTECA ===
1 - Livros
2 - Membros
3 - Empréstimos
0 - Sair
`);
}

function menuLivros() {
    console.log(`
--- LIVROS ---
1 - Listar
2 - Adicionar
3 - Remover
0 - Voltar
`);
}

function menuMembros() {
    console.log(`
--- MEMBROS ---
1 - Listar
2 - Adicionar
3 - Remover
0 - Voltar
`);
}

function menuEmprestimos() {
    console.log(`
--- EMPRÉSTIMOS ---
1 - Listar ativos
2 - Listar histórico
3 - Emprestar
4 - Devolver
0 - Voltar
`);
}

function executar() {
    while (true) {
        menu();
        const op = input("Escolha: ");

        if (op === "0") break;

        if (op === "1") {
            menuLivros();
            const o = input("Escolha: ");
            if (o === "1") console.log(livroService.listar());
            if (o === "2") {
                const t = input("Título: ");
                const a = input("Autor: ");
                const i = input("ISBN: ");
                const ano = Number(input("Ano: "));
                livroService.adicionar(new Livro(t, a, i, ano));
            }
            if (o === "3") {
                const i = input("ISBN: ");
                livroService.remover(i);
            }
        }

        if (op === "2") {
            menuMembros();
            const o = input("Escolha: ");
            if (o === "1") console.log(membroService.listar());
            if (o === "2") {
                const n = input("Nome: ");
                const tel = input("Telefone: ");
                const mat = input("Matrícula: ");
                const end = input("Endereço: ");
                membroService.adicionar(new Membro(n, tel, mat, end));
            }
            if (o === "3") {
                const mat = input("Matrícula: ");
                membroService.remover(mat);
            }
        }

        if (op === "3") {
            menuEmprestimos();
            const o = input("Escolha: ");
            if (o === "1") console.log(emprestimoService.listarAtivos());
            if (o === "2") console.log(emprestimoService.listarHistorico());
            if (o === "3") {
                const isbn = input("ISBN: ");
                const mat = input("Matrícula: ");
                emprestimoService.emprestar(isbn, mat);
            }
            if (o === "4") {
                const isbn = input("ISBN: ");
                emprestimoService.devolver(isbn);
            }
        }
    }
}

executar();
