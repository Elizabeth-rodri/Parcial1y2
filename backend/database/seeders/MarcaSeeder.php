<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use App\Models\Marca;

class MarcaSeeder extends Seeder
{
    
    public function run(): void
    {
        //creo algunas marcas de prueba
        Marca::create(['nombre' => 'Samsung', 'estado' => true]);
        Marca::create(['nombre' => 'LG', 'estado' => true]);
        Marca::create(['nombre' => 'Sony', 'estado' => true]);
        Marca::create(['nombre' => 'Huawei', 'estado' => true]);
        Marca::create(['nombre' => 'Apple', 'estado' => true]);
    }
}
