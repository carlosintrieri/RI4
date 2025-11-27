// empresa.js - Módulo ES6

export default class Empresa {
    #cnpj; // Atributo privado

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    getCNPJ() {
        return this.#cnpj;
    }

    getRazaoSocial() {
        return this.razaoSocial;
    }

    setRazaoSocial(novaRazaoSocial) {
        this.razaoSocial = novaRazaoSocial;
    }

    getNomeFantasia() {
        return this.nomeFantasia;
    }

    setNomeFantasia(novoNomeFantasia) {
        this.nomeFantasia = novoNomeFantasia;
    }

    getRazaoSocialMaiusculo() {
        return this.razaoSocial.toUpperCase();
    }

    getRazaoSocialMinusculo() {
        return this.razaoSocial.toLowerCase();
    }

    getNomeFantasiaMaiusculo() {
        return this.nomeFantasia.toUpperCase();
    }

    getNomeFantasiaMinusculo() {
        return this.nomeFantasia.toLowerCase();
    }

    getCNPJMaiusculo() {
        return this.#cnpj.toUpperCase();
    }

    getCNPJMinusculo() {
        return this.#cnpj.toLowerCase();
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    removerCliente(cliente) {
        this.clientes.delete(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    removerTelefone(telefone) {
        this.telefones.delete(telefone);
    }

    detalhe() {
        let output = "Razão Social: " + this.razaoSocial + "\n";
        output += "Nome fantasia: " + this.nomeFantasia + "\n";
        output += "cnpj: " + this.#cnpj + "\n";
        output += "Endereço\n";
        output += "Rua: " + this.endereco.rua + " Bairro: " + this.endereco.cidade +
            " Cidade: " + this.endereco.cidade + " numero: " + this.endereco.numero + "\n";

        // Exibir telefones da empresa
        this.telefones.forEach(tel => {
            output += "ddd: " + tel.ddd + " numero: " + tel.numero + "\n";
        });
        output += "\n";

        // Exibir clientes
        this.clientes.forEach(cliente => {
            output += "Nome: " + cliente.nome + "\n";
            output += "Estado: " + cliente.endereco.estado + " cidade: " + cliente.endereco.cidade +
                " rua: " + cliente.endereco.rua + " numero: " + cliente.endereco.numero + "\n";

            cliente.telefones.forEach(tel => {
                output += "ddd: " + tel.ddd + " numero: " + tel.numero + "\n";
            });
            output += "\n";
        });

        return output;
    }
}