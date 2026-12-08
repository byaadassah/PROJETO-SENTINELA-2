// Gera dados fictícios de demonstração em backend/db.json.
// Uso: npm run seed:demo
// Se já existir um db.json, ele é guardado como db.json.bak antes de trocar.
// Os dados são fictícios, só para demonstração em sala de aula.
// (Os mesmos dados de backend/demo-data.js, que o servidor também usa
// para criar o banco sozinho na primeira inicialização.)
const fs = require("fs");
const path = require("path");
const demoData = require("../backend/demo-data");

const DB_FILE = path.join(__dirname, "..", "backend", "db.json");

const demo = demoData();

if (fs.existsSync(DB_FILE)) {
  fs.copyFileSync(DB_FILE, DB_FILE + ".bak");
  console.log("db.json anterior guardado em db.json.bak");
}

fs.writeFileSync(DB_FILE, JSON.stringify(demo, null, 2), "utf8");
console.log("Dados fictícios de demonstração criados em backend/db.json");
console.log("Login de demonstração: admin / 123 — triagem, medico, atendimento e almoxarifado / 1234");
