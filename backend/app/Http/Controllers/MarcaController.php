<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Marca;

class MarcaController extends Controller
{
    // traer todas las marcas
    public function index()
    {
        $lista = Marca::all();
        return response()->json($lista);
    }

    // guardar una marca nueva
    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'estado' => 'boolean'
        ]);

        $marca = Marca::create($datos);
        return response()->json($marca, 201);
    }

    // mostrar una marca
    public function show($id)
    {
        $marca = Marca::find($id);
        if (!$marca) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        return response()->json($marca);
    }

    // actualizar marca
    public function update(Request $request, $id)
    {
        $marca = Marca::find($id);
        if (!$marca) {
            return response()->json(['error' => 'No se encontro'], 404);
        }

        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'estado' => 'boolean'
        ]);

        $marca->update($datos);
        return response()->json($marca);
    }

    // eliminar (soft delete)
    public function destroy($id)
    {
        $marca = Marca::find($id);
        if (!$marca) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        $marca->delete();
        return response()->json(['mensaje' => 'Marca eliminada']);
    }
}