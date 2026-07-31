@props([
    'title' => 'Biscolim',
])

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    {{ $head ?? '' }}
</head>
<body class="min-h-screen bg-slate-50 font-sans text-slate-900">
    <x-layouts.navbar>
        {{ $navigation ?? '' }}
    </x-layouts.navbar>

    <main>
        {{ $slot }}
    </main>
</body>
</html>
