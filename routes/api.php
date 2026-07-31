<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProdutoController;
use App\Http\Controllers\UsuarioController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/produtos', [ProdutoController::class, 'index']);
Route::post('/salvar_produto',[ProdutoController::class,'salvar_produto']);
Route::put('/alterar_produto/{id}', [ProdutoController::class, 'alterar_produto']);
Route::delete('/deletar_produto/{id}', [ProdutoController::class, 'deletar_produto']);
Route::post('/usuarios', [UsuarioController::class, 'criar_usuario'])->name('usuarios.criar');
