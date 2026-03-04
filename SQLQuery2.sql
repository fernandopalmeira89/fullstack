CREATE TABLE Aluno

(

    AlunoId INT IDENTITY(1,1) PRIMARY KEY,

    AlunoNome VARCHAR(80),

    AlunoCPF VARCHAR(14),

    AlunoCelular VARCHAR(11),

    AlunoRenda DECIMAL(12,2),

    AlunoNascimento DATETIME,

    AlunoDataCad DATETIME DEFAULT GETDATE()

);

INSERT INTO Aluno

(

    AlunoNome,

    AlunoCPF,

    AlunoCelular,

    AlunoRenda,

    AlunoNascimento

)

VALUES

(

    'Jose',

    '12312312312',

    '18993939939',

    12500.00,

    '1980-02-01'

);

CREATE TABLE Autor

(

    id_autor INT IDENTITY(1,1) PRIMARY KEY,

    nome VARCHAR(100)

);

CREATE TABLE Editora

(

    id_editora INT IDENTITY(1,1) PRIMARY KEY,

    nome VARCHAR(100),

    endereco VARCHAR(200),

    telefone VARCHAR(20),

    email VARCHAR(100)

);

CREATE TABLE Livros

(

    id_livro INT IDENTITY(1,1) PRIMARY KEY,

    titulo VARCHAR(150),

    id_autor INT,

    id_editora INT,

    isbn VARCHAR(20) UNIQUE,

    FOREIGN KEY (id_autor) REFERENCES Autor(id_autor),

    FOREIGN KEY (id_editora) REFERENCES Editora(id_editora)

);

CREATE TABLE Emprestimo

(

    id_emprestimo INT IDENTITY(1,1) PRIMARY KEY,

    id_aluno INT,

    data_emprestimo DATE,

    data_devolucao DATE,

    FOREIGN KEY (id_aluno) REFERENCES Aluno(AlunoId)

);

CREATE TABLE Itens_Emprestimo

(

    id_emprestimo INT,

    id_livro INT,

    PRIMARY KEY (id_emprestimo, id_livro),

    FOREIGN KEY (id_emprestimo) REFERENCES Emprestimo(id_emprestimo),

    FOREIGN KEY (id_livro) REFERENCES Livros(id_livro)

);
 