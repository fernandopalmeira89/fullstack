CREATE TRIGGER ALTERA_SALARIO

ON FUNCIONARIO

AFTER UPDATE 

AS

	BEGIN 

		IF UPDATE (FUNCIONARIOSALARIO)

		BEGIN 

			INSERT INTO LOG_SALARIO (FuncionarioId, SalarioAntigo,SalarioNovo)

			SELECT I.FuncionarioId,D.FuncionarioSalario,I.FuncionarioSalario

			FROM inserted i 

				JOIN deleted d ON i.FuncionarioID = d.FuncionarioID;

		END

	END;
 
 SELECT * FROM Funcionario 

UPDATE Funcionario
SET FuncionarioSalario = 13500
WHERE FuncionarioId = 12

SELECT * FROM LOG_SALARIO 

/* OPERACOES ARITMÉTICAS COM DADOS */

-- SUM -> SOMA OS VALORES DOS CAMPOS
SELECT SUM(FuncinarioSalario) AS TOTALFOLHA FROM Funcionario
	   SUM (FuncionarioSalario) * 12 AS valoranual FROM Funcionario

	   -- AVG - > CALCULA A MÉDIA 
	   SELECT AVG(FuncioarioSalario) AS MEDIASALARIAL FROM Funcionario

	   --COUNT -> CONTA QUANTOS REGISTRO TEM
	   SELECT COUNT(FuncionarioSalario) AS TOTALFUNCIONARIOS FROM Funcionario

	   /*GROUP BY - FAZ AGRUPAMENTO DOS VALORES EM CAMPO */
	   SELECT CARGO.CargoDescricao,
			  SUM(Funcionario.Funcionario.FuncionarioSalario) AS TOTAL
			  FROM Funcionario
			  LEFT OUTER JOIN CARGO
			  ON Funcionario.CargoId = Cargo.CargoId
			  GROUP BY  rollup (CARGO.CargoDescricao)
		