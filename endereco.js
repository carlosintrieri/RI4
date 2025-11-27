// endereco.js - Módulo ES6

export default class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    getEstado() {
        return this.estado;
    }

    setEstado(novoEstado) {
        this.estado = novoEstado;
    }

    getCidade() {
        return this.cidade;
    }

    setCidade(novaCidade) {
        this.cidade = novaCidade;
    }

    getRua() {
        return this.rua;
    }

    setRua(novaRua) {
        this.rua = novaRua;
    }

    getNumero() {
        return this.numero;
    }

    setNumero(novoNumero) {
        this.numero = novoNumero;
    }

    getEstadoMaiusculo() {
        return this.estado.toUpperCase();
    }

    getEstadoMinusculo() {
        return this.estado.toLowerCase();
    }

    getCidadeMaiusculo() {
        return this.cidade.toUpperCase();
    }

    getCidadeMinusculo() {
        return this.cidade.toLowerCase();
    }

    getRuaMaiusculo() {
        return this.rua.toUpperCase();
    }

    getRuaMinusculo() {
        return this.rua.toLowerCase();
    }
}