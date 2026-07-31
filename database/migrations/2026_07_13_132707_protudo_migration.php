<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up(): void
    {
        Schema::create('produto', function (Blueprint $table) {
            $table->id();
            $table->string('nome');
            $table->string('descricao')->nullable();
            $table->decimal('valor', 10, 2);
            $table->decimal('preco_promocional', 10, 2)->nullable();
            $table->integer('quant_estoque');
            $table->string('categoria')->nullable();
            $table->string('imagem')->nullable();
            $table->string('dimensoes')->nullable();
            $table->string('fabricante')->nullable();
            $table->timestamps();

           
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('produto');
    }
};
