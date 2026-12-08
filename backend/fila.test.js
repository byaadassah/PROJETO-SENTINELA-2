const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const diretorioTemporario = fs.mkdtempSync(path.join(os.tmpdir(), "hospital-fila-test-"));
process.env.HOSPITAL_DB_FILE = path.join(diretorioTemporario, "db.json");

const { app } = require("./server");

test("fila lista só quem aguarda o médico", async t => {
  const servidor = app.listen(0);
  t.after(async () => {
    await new Promise((resolve, reject) => {
      servidor.close(erro => erro ? reject(erro) : resolve());
    });
    fs.rmSync(diretorioTemporario, { recursive: true, force: true });
  });
  await new Promise(resolve => servidor.once("listening", resolve));

  const baseUrl = `http://127.0.0.1:${servidor.address().port}`;
  const requisitar = async (rota, opcoes) => {
    const resposta = await fetch(`${baseUrl}${rota}`, opcoes);
    return { resposta, dados: await resposta.json() };
  };
  const corpoJSON = dados => ({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });

  // O banco novo já nasce com os 3 pacientes fictícios da demonstração.
  const inicial = await requisitar("/fila");
  assert.equal(inicial.dados.length, 3);
  assert.ok(inicial.dados.every(p => p.status === "aguardando_medico"));

  const triagem = await requisitar("/triagem", corpoJSON({
    nome: "Paciente da fila",
    sintoma: "febre",
    temperatura: 38.5,
    alergia: "Nenhuma",
    observacao: ""
  }));
  assert.equal(triagem.resposta.status, 201);

  const fila = await requisitar("/fila");
  assert.equal(fila.dados.length, 4);
  const novo = fila.dados.find(p => p.nome === "Paciente da fila");
  assert.ok(novo);
  assert.equal(novo.status, "aguardando_medico");
  assert.ok(fila.dados.every(p => p.status === "aguardando_medico"));
});
