<?php

namespace App\Http\Controllers;

use App\Models\UsuarioModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UsuarioController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'senha' => 'required',
        ]);

        $usuario = UsuarioModel::where('email', $request->email)->first();

        if ($usuario && Hash::check($request->senha, $usuario->senha)) {
            $request->session()->put('usuario_logado', $usuario->id);

            return redirect('/inicio');
        }

        return redirect('/login_usuario')->withErrors([
            'email' => 'Email ou senha invalida.',
        ]);
    }

    public function criar_usuario(Request $request)
    {
        $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'numero' => 'nullable|string|max:20',
            'email' => 'required|email|unique:usuario,email',
            'cargo' => 'required|string|max:50',
            'senha' => 'required|string|min:6',
        ]);

        $dados['senha'] = Hash::make($dados['senha']);

        $usuario = UsuarioModel::create($dados);

         return response()->json(['message' => 'Sucesso!', 'data' => $usuario], 201);
    }
}
