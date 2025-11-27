// telefone.js - Módulo ES6

export default class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    getDDD() {
        return this.ddd;
    }

    setDDD(novoDDD) {
        this.ddd = novoDDD;
    }

    getNumero() {
        return this.numero;
    }

    setNumero(novoNumero) {
        this.numero = novoNumero;
    }

    getDDDMaiusculo() {
        return String(this.ddd).toUpperCase();
    }

    getDDDMinusculo() {
        return String(this.ddd).toLowerCase();
    }

    getNumeroMaiusculo() {
        return String(this.numero).toUpperCase();
    }

    getNumeroMinusculo() {
        return String(this.numero).toLowerCase();
    }
}