<?php

namespace App\Http\Controllers;

use App\Models\UsuarioModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdministradorController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'senha' => 'required',
        ]);

        $usuario = UsuarioModel::where('email', $request->email)->first();

        if ($usuario && $usuario->cargo == 'administrador' && Hash::check($request->senha, $usuario->senha)) {
            $request->session()->put('administrador_confirmado', true);

            return redirect('/dashboard');
        }

        return redirect('/administrador')->withErrors([
            'email' => 'Email, senha ou permissao invalida.',
        ]);
    }
}
