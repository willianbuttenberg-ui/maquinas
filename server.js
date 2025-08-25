const express = require('express');
const app = express();
const port = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Dados simulados (como se fosse um banco de dados)
let maquinas = [
    { 
        id: 1,
        maquina: 'Mandrilhadora',
        temperatura: '100',
        umidade: '90%',
        pressao: '150bar'
    },
    { 
        id: 2,
        maquina: 'Fresa topo',
        temperatura: '120',
        umidade: '45%',
        pressao: '65bar'
    }
];

// Rota GET - listar todos as maquinas
app.get('/maquinas', (req, res) => {
  res.json(maquinas);
});

// Rota GET - buscar maquinas por ID
app.get('/maquinas/:id', (req, res) => {
  const maquina = maquinas.find(u => u.id == req.params.id);
  maquina ? res.json(maquina) : res.status(404).json({ erro: 'Máquina não encontrada' });
});

// Rota POST - adicionar nova máquina usuário
app.post('/maquinas', (req, res) => {
  const novoMaquina = {
    id: maquinas.length + 1,
    maquina: req.body.maquina,
    temperatura: req.body.temperatura,
    umidade: req.body.umidade,
    pressao: req.body.pressao
  };
  maquinas.push(novoMaquina);
  res.status(201).json(novoMaquina);
});

// Rota DELETE - remover máquina por ID
app.delete('/maquinas/:id', (req, res) => {
  maquinas = maquinas.filter(u => u.id != req.params.id);
  res.json({ mensagem: 'Máquina removida com sucesso' });
});

// Iniciando o servidor
app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
