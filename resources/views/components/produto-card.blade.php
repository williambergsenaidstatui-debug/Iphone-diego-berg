@props(['produto' => null])

@php
    $temPromocao = $produto && $produto->preco_promocional && $produto->preco_promocional < $produto->valor;
@endphp

<article
    @if($produto) data-produto-id="{{ $produto->id }}" @endif
    class="produto-card snap-start shrink-0 w-64 bg-gradient-to-b from-zinc-900 via-zinc-900 to-black rounded-3xl shadow-lg hover:shadow-[0_0_35px_-8px_rgba(250,204,21,0.35)] hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-yellow-400/20">

    <div class="relative w-full h-44 bg-zinc-900 overflow-hidden">
        <img
            data-field="imagem"
            src="{{ $produto?->imagem_url ?? '' }}"
            alt="{{ $produto?->nome ?? '' }}"
            class="w-full h-full object-cover {{ $produto?->imagem_url ? '' : 'hidden' }}"
            onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');"
        >
        <div data-field="imagem-placeholder"
            class="w-full h-full flex items-center justify-center text-5xl text-yellow-400/70 {{ $produto?->imagem_url ? 'hidden' : '' }}">
            🍪
        </div>

        {{-- overlay sutil pra dar profundidade, igual à imagem de referência --}}
        <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>

        @if ($produto?->categoria)
            <span data-field="categoria"
                class="absolute top-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm border border-yellow-400/40 text-yellow-400 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                <span class="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                {{ $produto->categoria }}
            </span>
        @else
            <span data-field="categoria" class="absolute top-3 left-3 bg-black/60 border border-yellow-400/40 text-yellow-400 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full hidden"></span>
        @endif
    </div>

    <div class="p-4">
        <h3 data-field="nome" class="font-bold text-white leading-snug truncate">
            {{ $produto->nome ?? '' }}
        </h3>

        <p data-field="descricao" class="text-sm text-zinc-400 mt-1 line-clamp-2 min-h-[2.5rem]">
            {{ $produto->descricao ?? '' }}
        </p>

        <div class="mt-3 flex items-baseline gap-2">
            @if ($temPromocao)
                <span data-field="preco_promocional" class="text-lg font-bold text-yellow-400">
                    R$ {{ number_format($produto->preco_promocional, 2, ',', '.') }}
                </span>
                <span data-field="valor" class="text-sm text-zinc-500 line-through">
                    R$ {{ number_format($produto->valor, 2, ',', '.') }}
                </span>
            @else
                <span data-field="preco_promocional" class="text-lg font-bold text-yellow-400 hidden"></span>
                <span data-field="valor" class="text-lg font-bold text-white">
                    R$ {{ $produto ? number_format($produto->valor, 2, ',', '.') : '0,00' }}
                </span>
            @endif
        </div>
    </div>
</article>