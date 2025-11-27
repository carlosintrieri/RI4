// main.js - Arquivo principal de teste

import Empresa from './empresa.js';
import Cliente from './cliente.js';
import Telefone from './telefone.js';
import Endereco from './endereco.js';

console.log("=== TESTANDO MÓDULOS ES6 ===\n");

// Criar empresa
let enderecoEmpresa = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '987');
let empresa = new Empresa('ABC LTDA', 'Mercado Online', '999-999-999-999-99', enderecoEmpresa);

// Adicionar 2 telefones à empresa
let tel1Empresa = new Telefone('12', '99999999');
let tel2Empresa = new Telefone('12', '88888888');
empresa.adicionarTelefone(tel1Empresa);
empresa.adicionarTelefone(tel2Empresa);

// Criar 5 clientes
const nomes = ['João', 'Gabriel', 'Barbara', 'Márcia', 'Pedro'];

for (let i = 1; i <= 5; i++) {
    let endereco = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', String(400 + i * 10));
    let cliente = new Cliente(nomes[i - 1], `${i}${i}${i}.${i}${i}${i}.${i}${i}${i}-${i}${i}`, endereco);

    // Adicionar 2 telefones a cada cliente
    let tel1 = new Telefone(String(i).repeat(8), String(i).repeat(8));
    let tel2 = new Telefone(String(i).repeat(8), String(i).repeat(8));
    cliente.adicionarTelefone(tel1);
    cliente.adicionarTelefone(tel2);

    empresa.adicionarCliente(cliente);
}

// Exibir resultado
console.log(empresa.detalhe());