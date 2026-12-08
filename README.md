# Instituto Aurora Serena — Sistema hospitalar (base)

Sistema hospitalar de demonstração: atendimento, triagem, consulta médica,
almoxarifado, alta e chamada na TV. Os dados ficam em um arquivo JSON
(`backend/db.json`) — é uma base de sala de aula, não um sistema de produção.

## Como rodar

```bash
npm install
npm run seed:demo   # cria dados fictícios de demonstração em backend/db.json
npm start           # abre em http://localhost:3000
```

Se já existir um `db.json`, o seed guarda uma cópia em `db.json.bak` antes de trocar.

## Login de demonstração

| Usuário | Senha | Abre |
| --- | --- | --- |
| admin | 123 | Área administrativa |
| triagem | 1234 | Triagem |
| medico | 1234 | Painel médico |
| atendimento | 1234 | Atendimento |
| almoxarifado | 1234 | Almoxarifado |

## Fluxo da demonstração

1. **Atendimento** cadastra o paciente.
2. **Triagem** registra sintomas e temperatura (o risco é calculado: ≥39 °C
   vermelho, ≥38 °C amarelo, resto verde).
3. **Fila** (`fila.html`, rota `GET /fila`) mostra quem aguarda o médico.
4. **Médico** chama o paciente na TV e registra a consulta (a consulta dá
   baixa de 1 unidade do medicamento no estoque).
5. **Almoxarifado** controla o estoque e o histórico de movimentações.
6. **Admin** cadastra usuários e tem um botão para o almoxarifado.

## Rotas da API

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | `/health` | Diz se a API está no ar |
| POST | `/login` | Entra com usuário e senha |
| GET/POST | `/usuarios` | Lista e cadastra usuários |
| POST | `/atendimento` | Cadastra paciente |
| GET | `/pacientes` | Lista pacientes |
| POST | `/triagem` | Registra triagem |
| GET | `/triagens` | Lista triagens |
| GET | `/fila` | Lista quem aguarda o médico |
| GET/POST | `/estoque` | Lista e cadastra medicamentos |
| POST | `/estoque/:id/ajustes` | Entrada/retirada de estoque |
| GET | `/estoque/historico` | Histórico de movimentações |
| GET | `/lista-medicacoes` | Medicamentos disponíveis |
| POST | `/consulta` | Registra consulta (baixa o estoque) |
| GET | `/medicacoes` | Lista consultas |
| GET/POST | `/alta` | Lista e registra altas |
| POST | `/tv/chamar` | Chama paciente na TV |
| GET | `/tv/chamada` | Chamada atual e histórico da TV |

## Testes

```bash
npm test
```

## Limitações conhecidas (honestidade da demonstração)

- Os dados vivem em `backend/db.json` (no Render, no arquivo indicado por
  `HOSPITAL_DB_FILE`): se o servidor reiniciar em hospedagem com disco
  temporário (ex.: plano gratuito do Render), os dados se perdem — mas na
  primeira inicialização com o banco vazio o servidor cria sozinho os dados
  fictícios de demonstração (`backend/demo-data.js`), então cada deploy já
  nasce com a demo pronta. Para recriar os dados localmente, rode
  `npm run seed:demo`.
- As senhas ficam em texto puro no arquivo e as rotas não pedem login:
  qualquer um pode chamar a API direto. É uma base de estudo, sem
  autenticação de verdade, sem controle de acesso por perfil e sem auditoria.
