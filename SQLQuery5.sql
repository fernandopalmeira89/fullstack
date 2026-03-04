UPDATE Alunos set aluno_nome = 'Gustavo - T2 - FullStack' WHERE id_aluno = 3;

SELECT * FROM Alunos;

CREATE UNIQUE INDEX UQ_ALunos_CPF
ON Alunos (aluno_CPF);

UPDATE Alunos set aluno_CPF = '111.111.111-12' WHERE id_aluno = 4;
UPDATE Alunos set aluno_CPF = '111.111.111-13' WHERE id_aluno = 5;
UPDATE Alunos set aluno_CPF = '111.111.111-14' WHERE id_aluno = 6;
UPDATE Alunos set aluno_CPF = '111.111.111-15' WHERE id_aluno = 7;
UPDATE Alunos set aluno_CPF = '111.111.111-16' WHERE id_aluno = 3;