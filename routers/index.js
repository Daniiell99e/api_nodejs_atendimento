const routerAtendimento = require("./atendimentoRote");
module.exports = (app, express) => {
    app.use(express.json());
    app.use(express.urlencoded({extended: true}));
    app.use(routerAtendimento);
}