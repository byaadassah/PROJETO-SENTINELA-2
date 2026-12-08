// Gera dados fictícios de demonstração em backend/db.json.
// Uso: npm run seed:demo
// Se já existir um db.json, ele é guardado como db.json.bak antes de trocar.
// Os dados são fictícios, só para demonstração em sala de aula.
const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "..", "backend", "db.json");

const agora = () => new Date().toISOString();

const demo = {
  usuarios: [
    { id: 1, usuario: "admin", senha: "123", tipo: "admin" },
    { id: 2, usuario: "triagem", senha: "1234", tipo: "triagem" },
    { id: 3, usuario: "medico", senha: "1234", tipo: "medico" },
    { id: 4, usuario: "atendimento", senha: "1234", tipo: "atendimento" },
    { id: 5, usuario: "almoxarifado", senha: "1234", tipo: "almoxarifado" }
  ],
  pacientes: [
    { id: 101, nome: "Ana Souza", cpf: "12345678909", tipo: "Particular", status: "triagem", createdAt: agora() },
    { id: 102, nome: "Carlos Mendes", cpf: "98765432100", tipo: "Convenio", status: "triagem", createdAt: agora() },
    { id: 103, nome: "Mariana Lopes", cpf: "11122233344", tipo: "Particular", status: "triagem", createdAt: agora() }
  ],
  triagens: [
    { id: 201, nome: "Ana Souza", sintoma: "febre", temperatura: 38.5, alergia: "Nenhuma", observacao: "Acompanhar temperatura", risco: "amarelo", status: "aguardando_medico", createdAt: agora() },
    { id: 202, nome: "Carlos Mendes", sintoma: "dor de cabeça", temperatura: 36.8, alergia: "Dipirona", observacao: "", risco: "verde", status: "aguardando_medico", createdAt: agora() },
    { id: 203, nome: "Mariana Lopes", sintoma: "falta de ar", temperatura: 39.2, alergia: "Nenhuma", observacao: "Prioridade", risco: "vermelho", status: "aguardando_medico", createdAt: agora() }
  ],
  consultas: [],
  altas: [],
  estoque: [
    { id: "301", nome: "Paracetamol 500mg", quantidade: 40, unidade: "comprimidos", categoria: "Analgésicos", createdAt: agora() },
    { id: "302", nome: "Dipirona 500mg", quantidade: 25, unidade: "comprimidos", categoria: "Analgésicos", createdAt: agora() },
    { id: "303", nome: "Soro fisiológico 0,9%", quantidade: 12, unidade: "frascos", categoria: "Soros", createdAt: agora() },
    { id: "304", nome: "Amoxicilina 500mg", quantidade: 18, unidade: "cápsulas", categoria: "Antibióticos", createdAt: agora() }
  ],
  historico_estoque: [
    { id: "301-entrada", medicamentoId: "301", nome: "Paracetamol 500mg", quantidade: 40, observacao: "Cadastro inicial", createdAt: agora() },
    { id: "302-entrada", medicamentoId: "302", nome: "Dipirona 500mg", quantidade: 25, observacao: "Cadastro inicial", createdAt: agora() },
    { id: "303-entrada", medicamentoId: "303", nome: "Soro fisiológico 0,9%", quantidade: 12, observacao: "Cadastro inicial", createdAt: agora() },
    { id: "304-entrada", medicamentoId: "304", nome: "Amoxicilina 500mg", quantidade: 18, observacao: "Cadastro inicial", createdAt: agora() }
  ],
  tv_chamada: null,
  tv_historico: []
};

if (fs.existsSync(DB_FILE)) {
  fs.copyFileSync(DB_FILE, DB_FILE + ".bak");
  console.log("db.json anterior guardado em db.json.bak");
}

fs.writeFileSync(DB_FILE, JSON.stringify(demo, null, 2), "utf8");
console.log("Dados fictícios de demonstração criados em backend/db.json");
console.log("Login de demonstração: admin / 123 — triagem, medico, atendimento e almoxarifado / 1234");
