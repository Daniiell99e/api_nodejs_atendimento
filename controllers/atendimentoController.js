const atendimentoModel = require("../models/atendimentoModel")

class AtendimentoController {
    buscar(){
        return atendimentoModel.listar();
    }
    criar(novoAtendimento) {
        return atendimentoModel.criar(novoAtendimento)
    }
    altualizar(id){
        return "Alterando atendimento número"+ id + "...";
    }
    deletar(id){
        return "Deletando atendimento número"+ id + "...";
    }
}

module.exports = new AtendimentoController();