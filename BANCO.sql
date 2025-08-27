CREATE DATABASE controle_atendimento;
USE controle_atendimento;

CREATE TABLE IF NOT EXISTS atendimentos (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    data DATE,
    servico VARCHAR(100),
    cliente VARCHAR(100),
    status ENUM('ativo', 'realizado', 'cancelado') DEFAULT 'ativo'
);


INSERT INTO atendimentos (data, servico, cliente, status)
VALUES ('2025-08-24', 'Pintura de parede', 'João Silva', 'ativo');

SELECT * FROM atendimentos;
