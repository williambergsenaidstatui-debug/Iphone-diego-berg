@props(['produtos' => collect()])

<section id="produtos" class="relative py-16 px-4 sm:px-8 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 overflow-hidden">

    {{-- glow decorativo de fundo, pra remeter ao clima quente da referência --}}
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-6xl mx-auto relative">
        <div class="flex items-end justify-between mb-8">
            <div>
                <span class="inline-flex items-center gap-2 bg-black/60 border border-yellow-400/40 text-yellow-400 text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">
                    <span class="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                    Sem glúten, cheio de sabor
                </span>
                <h2 class="text-3xl sm:text-4xl font-bold text-white mt-3">
                    Nossos <span class="text-yellow-400">Biscoitos</span>
                </h2>
            </div>

            <div class="hidden sm:flex gap-2">
                <button type="button" data-carousel-prev
                    class="w-10 h-10 rounded-full bg-zinc-900 border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-black transition flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button type="button" data-carousel-next
                    class="w-10 h-10 rounded-full bg-zinc-900 border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-black transition flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                </button>
            </div>
        </div>

        <div class="relative">
            <div id="produtos-track" data-carousel-track
                class="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 -mx-1 px-1 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:bg-yellow-400 [&::-webkit-scrollbar-thumb]:rounded-full">

                @forelse ($produtos as $produto)
                    <x-produto-card :produto="$produto" />
                @empty
                    <div id="produtos-vazio" class="w-full text-center py-16 text-zinc-400">
                        Em breve novidades por aqui 🍪
                    </div>
                @endforelse

            </div>
        </div>
    </div>

    <template id="template-card-produto">
        <x-produto-card :produto="null" />
    </template>

</section>