<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ProdutoModel;


class ProdutoController extends Controller
{
    public function salvar_produto(Request $request)
    {
       $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'descricao' => 'nullable|string',
            'valor' => 'required|numeric',
            'preco_promocional' => 'nullable|numeric',
            'quant_estoque' => 'required|integer',
            'categoria' => 'nullable|string|max:100',
            'imagem' => 'nullable|string|max:255',
            'dimensoes' => 'nullable|string|max:100',
            'fabricante' => 'nullable|string|max:100',
        ]);

        $produto = ProdutoModel::create($dados);

        return response()->json(['message' => 'Produto salvo com sucesso!', 'data' => $produto], 201);
    }

    public function alterar_produto(Request $request, $id)
    {
        $produto = ProdutoModel::findOrFail($id);

        $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'descricao' => 'nullable|string',
            'valor' => 'required|numeric',
            'preco_promocional' => 'nullable|numeric',
            'quant_estoque' => 'required|integer',
            'categoria' => 'nullable|string|max:100',
            'imagem' => 'nullable|string|max:255',
            'dimensoes' => 'nullable|string|max:100',
            'fabricante' => 'nullable|string|max:100',
        ]);

        $produto->update($dados);

        return response()->json(['message' => 'Produto alterado com sucesso!', 'data' => $produto], 200);
    }

    public function index()
    {
        return response()->json(ProdutoModel::all(), 200);
    }

    public function deletar_produto($id)
    {
        $produto = ProdutoModel::findOrFail($id);
        $produto->delete();

        return response()->json(['message' => 'Produto deletado com sucesso!'], 200);
    }
}
