<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Proveedor;

class ProveedorSeeder extends Seeder
{
    
    public function run(): void
    {
        //proveedores
        Proveedor::create(['nombre' => 'Distribuidora La Central', 'telefono' => '2222-1111', 'estado' => true]);
        Proveedor::create(['nombre' => 'Importaciones SV', 'telefono' => '2233-4455', 'estado' => true]);
        Proveedor::create(['nombre' => 'Comercial Gonzalez', 'telefono' => '2266-7788', 'estado' => true]);
    }
}
