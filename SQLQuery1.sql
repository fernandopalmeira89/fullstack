CREATE TABLE ALUNO
(
AlunoId integer primary key identity(1,1),
AlunoNome varchar(80),
AlunoCPF varchar(14),
AlunoCelular varchar(11),
AlunoRenda decimal(12,2),
AlunoDataCad datetime default getdate()
)

select * from aluno --Lista
insert into ALUNO (AlunoNome,AlunoCPF,AlunoCelular,AlunoRenda,AlunoDataCad)
values('JOSE DA SILVA','123456789','1833444400',12500.00,'01-02-1980')


CREATE TABLE LIVROS
(
LivrosId integer primary key identity(1,1),

