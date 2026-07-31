<?php

use App\Http\Controllers\AdministradorController;
use App\Http\Controllers\UsuarioController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'inicio')->name('inicio');

Route::view('/inicio', 'inicio');

Route::view('/administrador', 'senha_dashboard')->name('administrador.login');

Route::post('/administrador', [AdministradorController::class, 'index'])->name('administrador.validar');

Route::get('/dashboard', function () {
    return view('Dashboard');
})->middleware('administradorMiddleware')->name('dashboard');

Route::view('/usuarios/cadastro', 'cadastro_usuario')->name('usuarios.cadastro');
Route::view('/cadastro_usuario', 'cadastro_usuario');
Route::view('/usuarios', 'cadastro_usuario');

Route::view('/login_usuario', 'login_usuario')->name('usuario.login');
Route::post('/login_usuario', [UsuarioController::class, 'index'])->name('usuario.validar');
