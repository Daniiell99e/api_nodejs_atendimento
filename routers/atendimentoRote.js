// const Router = require("express").Router;
const { Router } = require("express");
const router = Router();
const atendimentoController = require("../controllers/atendimentoController");

//get post  put delete

router.get("/atendimentos", (req, res) => {
    const listaAtendimentos = atendimentoController.buscar();
    listaAtendimentos
    .then((atendimentos) => res.status(200).json(atendimentos))
    .catch((error) => res.status(400).json(error.message));
});

router.post("/atendimentos", (req, res) => {
    const novoAtendimento = req.body;
    const atendimento = atendimentoController.criar(novoAtendimento);
    atendimento
    .then(atendimentoCriado => res.status(201).json(atendimentoCriado))
    .catch(error => res.status(400).json(error.message))
});

router.put("/atendimento/:id", (req, res) => {
    const {id} = req.params;
    const resposta = atendimentoController.altualizar(id);
    res.send(resposta);
});

router.delete("/atendimentos/:id", (req, res) => {
    const {id} = req.params;
    const resposta = atendimentoController.deletar(id);
    res.send(resposta);
});

module.exports = router;
