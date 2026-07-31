<x-layouts.app title="Dashboard | Biscolim">
    <x-slot:navigation>
        <a href="{{ route('inicio') }}">Início</a>
        <a href="{{ route('usuario.login') }}">Entrar</a>
        <a href="{{ route('usuarios.cadastro') }}">Criar conta</a>
    </x-slot:navigation>

    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold tracking-tight text-amber-950">Dashboard</h1>
    </section>
</x-layouts.app>
