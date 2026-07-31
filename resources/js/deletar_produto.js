$(document).ready(function(){

    alert("Tudo funcionando");


    $("#meu").click(function(){
        const id = $("#produto_id").val() || $("#id").val();

        if (!id) {
            alert("Informe o ID do produto para deletar.");
            return;
        }

        $.ajax({
            url: "../api/deletar_produto/" + id,
            method: "DELETE",
            success: function (res) {

                alert("Deletado com sucesso")
                console.log(res);
                window.location.href = '/inicio';
            },
            error: function () {
                alert("Erro ao deletar produto.");
            },

        });

    });



});
