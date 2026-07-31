<x-layouts.app title="Biscolim">
    <x-slot:navigation>
        <a href="{{ route('inicio') }}" class="font-medium text-slate-600 transition hover:text-indigo-600">Início</a>
        <a href="{{ route('usuario.login') }}" class="font-medium text-slate-600 transition hover:text-indigo-600">Entrar</a>
        <a href="{{ route('usuarios.cadastro') }}" class="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700">Criar conta</a>
    </x-slot:navigation>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Bem-vindo à Biscolim</h1>
    </section>
</x-layouts.app>
