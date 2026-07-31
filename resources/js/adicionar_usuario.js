import $ from 'jquery';

$('#btn-salvar').on('click', function(e) {
    e.preventDefault(); // Impede a página de recarregar

    // Coleta os dados do formulário
    let dadosUsuario = {
        nome: $('#nome').val(),
        numero: $('#numero').val(),
        email: $('#email').val(),
        cargo: $('#cargo').val(),
        senha: $('#senha').val()
    };

    // Envia os dados via POST para o back-end
    $.ajax({
        url: '/usuarios',
        method: 'POST',
        data: dadosUsuario,
        success: function(response) {
            alert('Usuário salvo com sucesso!');
        },
        error: function(xhr) {
            alert('Erro ao salvar usuário.');
        }
    });
});
