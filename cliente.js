// cliente.js - Módulo ES6

export default class Cliente {
    #cpf; // Atributo privado

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    getCPF() {
        return this.#cpf;
    }

    getNome() {
        return this.nome;
    }

    setNome(novoNome) {
        this.nome = novoNome;
    }

    getNomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    getNomeMinusculo() {
        return this.nome.toLowerCase();
    }

    getCPFMaiusculo() {
        return this.#cpf.toUpperCase();
    }

    getCPFMinusculo() {
        return this.#cpf.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    removerTelefone(telefone) {
        this.telefones.delete(telefone);
    }
}