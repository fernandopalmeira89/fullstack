// Botão Sair: Confirma e fecha a aba (se permitido pelo navegador)
            $("#btsair").click(function() {
                             
               if (confirm("Deseja realmente sair?")) {
                    window.close(); // Alguns navegadores podem bloquear essa ação
                }
               
            });
 
             // Botão Cancelar Venda: Confirma antes de apagar todos os itens
            $("#btcancelar").click(function() {
                if (confirm("Tem certeza que deseja cancelar esta venda? Todos os dados serão apagados.")) {
                    limparFormulario();
                }
            });
 
            // Função para limpar todos os campos e tabelas
            function limparFormulario() {
                $("#cliente").val("1");
                $("#tbdata").val("");
                $("#fpagamento").val("1");
                $("#tbtotal").val("");
                $("#tbquantidade").val(1);
                $("#tbvrunitario").val("");
                $("#tbvrtotalitem").val("");
                $("#tbitens tbody").empty(); // Remove todas as linhas da tabela de itens
 
                const hoje = new Date();
                const ano = hoje.getFullYear();
                const mes = String(hoje.getMonth() + 1).padStart(2, '0');
                const dia = String(hoje.getDate()).padStart(2, '0');
               
                const dataFormatada = `${ano}-${mes}-${dia}`;  
                $('#tbdata').val(dataFormatada);
 
 
            }
 
             // Botão Nova Venda: Limpa todos os campos e reinicia a venda
            $("#btnovo").click(function() {
                if (confirm("Iniciar uma nova venda? Isso apagará os dados atuais.")) {
                    limparFormulario();
                    $("#cliente").focus();
                }
            });
 
            // Atualiza o valor unitário ao escolher um produto
            $("#produtos").change(function () {
                var valor = $("#produtos").val();
                var preco = 0;
 
                if(valor == "1") preco = 59.99;
                else if (valor == "2") preco = 19.99;
                else if (valor == "3") preco = 29.99;
 
                $("#tbvrunitario").val(preco.toFixed(2));
                $("#tbquantidade").val(1);
                calcularTotalItem();
            });
           
            // Função para calcular o total do item
            function calcularTotalItem() {
                var quantidade = parseFloat($("#tbquantidade").val()) || 0;
                var valorUnitario = parseFloat($("#tbvrunitario").val()) || 0;
                var total = quantidade * valorUnitario;
                $("#tbvrtotalitem").val(total.toFixed(2));
            }
 
            // Atualiza o total do item ao alterar a quantidade
            $("#tbquantidade").on("input", function() {
                calcularTotalItem();
            });
 
 
           
 
            // Adicionar item à tabela ao clicar no botão
            $("#btadicionar").click(function() {
                var produto = $("#produtos option:selected").text();
                var quantidade = $("#tbquantidade").val();
                var valorUnitario = $("#tbvrunitario").val();
                var total = $("#tbvrtotalitem").val();
 
                if(quantidade == "" || quantidade <= 0) {
                    alert("Informe uma quantidade válida!");
                    return;
                }
 
                // Adiciona a linha na tabela de itens adicionados
                $("#tbitens tbody").append(`
                    <tr>
                        <td>${produto}</td>
                        <td>${quantidade}</td>
                        <td>R$ ${valorUnitario}</td>
                        <td>R$ ${total}</td>
                        <td><button class="remover">Remover</button></td>
                    </tr>
                `);
 
                // Atualiza o total da venda
                atualizarTotalVenda();
 
                // Limpa os campos de entrada
                $("#tbquantidade").val(1);
                $("#tbvrunitario").val("");
                $("#tbvrtotalitem").val("");
            });
 
 
            // Atualiza o total da venda somando todos os valores da tabela
            function atualizarTotalVenda() {
                var totalVenda = 0;
                $("#tbitens tbody tr").each(function() {
                    var valor = parseFloat($(this).find("td:eq(3)").text().replace("R$ ", "")) || 0;
                    totalVenda += valor;
                });
                $("#tbtotal").val(totalVenda.toFixed(2));
                $("tbtitvenda").val(totalVenda.toFixed(2));
            }
 
            // Remover item da tabela
            $(document).on("click", ".remover", function() {
                $(this).closest("tr").remove();
                atualizarTotalVenda();
            });  

            // Chama a funcao
            $("#tbtotrecebido").keyup(function () {
                calculaTroco()
            })

            // Função para calcular o troco
            function calculaTroco(){
                var total = parseFloat($("tbtotvenda").val()) || 0;
                var recebido = parseFloat($("tbtotrecebido").val()) || 0;
                var troco = 0;
                if (total < recebido)
                {
                    troco = (recebido - total);
                    $("tbtottroco").val(troco.toFixed(2));
                }
            }
 