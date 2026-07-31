$(document).ready(function(){

    alert("Tudo funcionando");


    $("#salvar").click(function(){

        $.ajax({
            url: "../api/salvar_produto" ,
            method: "POST",
            data: { 

               
                nome : $("#nome").val() ,
                descricao: $("#descricao").val(),
                valor: $("#valor").val(),
                preco_promocional: $("#preco_promocional").val(),
                quant_estoque : $("#quant_estoque").val() ,
                categoria: $("#categoria").val(),
                imagem: $("#imagem").val(),
                dimensoes: $("#dimensoes").val(),
                fabricante: $("#fabricante").val(),
               
                

             },






            success: function (res) {

                alert("Salvo com sucesso")
            },

            

        });

    });



});
