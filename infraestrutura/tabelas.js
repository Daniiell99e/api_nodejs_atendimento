class Tabelas {
    init(conexao) {
        this.conexao = conexao
        this.criarTabelaAtendimento();
    }

    criarTabelaAtendimento() {
        const sql = `
            CREATE TABLE IF NOT EXISTS atendimentos (
            id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
            data DATE,
            servico VARCHAR(100),
            cliente VARCHAR(100),
            status ENUM('ativo', 'realizado', 'cancelado') DEFAULT 'ativo'
        );
        `;
        this.conexao.query(sql, (error) => {
            if(error){
                console.log("Eita deu erro na hora de criar a tabela atendimentos");
                console.log(error.message);
                return;
            }
            console.log("show criou a tabela com sucesso...");
        });
    }
}



module.exports = new Tabelas();