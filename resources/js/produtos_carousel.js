/**
 * Controla o carrossel de produtos (setas de navegação) e expõe
 * window.adicionarCardProduto(produto) para criar um card novo no carrossel
 * assim que um produto é salvo no banco (sem precisar recarregar a página).
 */

function formatarPreco(valor) {
    const numero = Number(valor ?? 0);
    return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function preencherCard(card, produto) {
    card.dataset.produtoId = produto.id;

    const nome = card.querySelector('[data-field="nome"]');
    if (nome) nome.textContent = produto.nome ?? '';

    const descricao = card.querySelector('[data-field="descricao"]');
    if (descricao) descricao.textContent = produto.descricao ?? '';

    const imagem = card.querySelector('[data-field="imagem"]');
    const placeholder = card.querySelector('[data-field="imagem-placeholder"]');
    if (produto.imagem_url) {
        imagem.src = produto.imagem_url;
        imagem.classList.remove('hidden');
        placeholder?.classList.add('hidden');
    } else {
        imagem.classList.add('hidden');
        placeholder?.classList.remove('hidden');
    }

    const categoria = card.querySelector('[data-field="categoria"]');
    if (categoria) {
        if (produto.categoria) {
            categoria.textContent = produto.categoria;
            categoria.classList.remove('hidden');
        } else {
            categoria.classList.add('hidden');
        }
    }

    const valor = card.querySelector('[data-field="valor"]');
    const promo = card.querySelector('[data-field="preco_promocional"]');
    const temPromocao = produto.preco_promocional && Number(produto.preco_promocional) < Number(produto.valor);

    if (temPromocao) {
        promo.textContent = formatarPreco(produto.preco_promocional);
        promo.classList.remove('hidden');
        valor.textContent = formatarPreco(produto.valor);
        valor.classList.remove('text-stone-800', 'text-lg', 'font-bold');
        valor.classList.add('text-sm', 'text-stone-400', 'line-through');
    } else {
        promo.classList.add('hidden');
        valor.textContent = formatarPreco(produto.valor);
        valor.classList.remove('text-sm', 'text-stone-400', 'line-through');
        valor.classList.add('text-lg', 'font-bold', 'text-stone-800');
    }
}

/**
 * Cria (ou atualiza) o card de um produto no carrossel.
 * Chame isso no "success" do salvar_produto / alterar_produto.
 */
window.adicionarCardProduto = function (produto) {
    const track = document.querySelector('#produtos-track');
    const template = document.querySelector('#template-card-produto');
    if (!track || !template) return;

    // Se o produto já tem um card (edição), atualiza em vez de duplicar
    const existente = track.querySelector(`[data-produto-id="${produto.id}"]`);
    if (existente) {
        preencherCard(existente, produto);
        return;
    }

    // Remove o estado "vazio" (sem produtos) se existir
    document.querySelector('#produtos-vazio')?.remove();

    const novoCard = template.content.firstElementChild.cloneNode(true);
    preencherCard(novoCard, produto);

    // Efeito de entrada suave
    novoCard.style.opacity = '0';
    novoCard.style.transform = 'scale(0.9)';
    track.prepend(novoCard);

    if (window.gsap) {
        window.gsap.to(novoCard, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
    } else {
        requestAnimationFrame(() => {
            novoCard.style.transition = 'opacity .3s ease, transform .3s ease';
            novoCard.style.opacity = '1';
            novoCard.style.transform = 'scale(1)';
        });
    }

    track.scrollTo({ left: 0, behavior: 'smooth' });
};

window.removerCardProduto = function (id) {
    document.querySelector(`#produtos-track [data-produto-id="${id}"]`)?.remove();
};

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('#produtos-track');
    if (!track) return;

    const larguraScroll = () => track.querySelector('.produto-card')?.offsetWidth
        ? track.querySelector('.produto-card').offsetWidth + 20
        : 280;

    document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => {
        track.scrollBy({ left: -larguraScroll(), behavior: 'smooth' });
    });

    document.querySelector('[data-carousel-next]')?.addEventListener('click', () => {
        track.scrollBy({ left: larguraScroll(), behavior: 'smooth' });
    });
});
