<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use App\Models\Categoria;

class CategoriaSeeder extends Seeder
{
    
    public function run(): void
    {
        // categorias de prueba
        Categoria::create(['nombre' => 'Electrodomésticos', 'estado' => true]);
        Categoria::create(['nombre' => 'Celulares', 'estado' => true]);
        Categoria::create(['nombre' => 'Computadoras', 'estado' => true]);
        Categoria::create(['nombre' => 'Televisores', 'estado' => true]);
    }
}
