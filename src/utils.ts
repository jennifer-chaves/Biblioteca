import fs from "fs";

export function salvarArquivo(caminho: string, dados: any) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

export function carregarArquivo(caminho: string) {
    if (!fs.existsSync(caminho)) {
        fs.writeFileSync(caminho, "[]");
        return [];
    }

    const conteudo = fs.readFileSync(caminho, "utf-8").trim();
    return conteudo ? JSON.parse(conteudo) : [];
}
