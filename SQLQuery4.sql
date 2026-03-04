INSERT INTO Alunos
	(aluno_nome, aluno_CPF, aluno_celular, aluno_renda, aluno_nascimento)
	VALUES
	('Jose Full stack - T2', '123.456.789-79', '18991506230', 1250.32, '1980-02-01'),
	('Jose Full stack - T2', '123.456.789-79', '18991506230', 1250.32, '1980-02-01'),
	('Bruna - T2', '123.456.789-79', '18991506230', 1250.32, '1980-02-01'),
	('Maria - T2', '123.456.789-79', '18991506230', 1250.32, '1980-02-01'),
	('Talles - T2', '123.456.789-79', '18991506230', 1250.32, '1980-02-01');

	UPDATE Alunos set aluno_nome = 'Gustavo - T2 - FullStack' WHERE id_aluno = 3;

SELECT * FROM Alunos;