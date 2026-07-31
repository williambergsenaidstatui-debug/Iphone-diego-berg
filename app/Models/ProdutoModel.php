<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class ProdutoModel extends Model
{
    protected $table = 'produto';
    protected $fillable = [
        'nome',
        'descricao',
        'valor',
        'preco_promocional',
        'quant_estoque',
        'categoria',
        'imagem',
        'dimensoes',
        'fabricante',
    ];
}
