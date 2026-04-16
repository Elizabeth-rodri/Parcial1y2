<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Categoria;

class CategoriaController extends Controller
{
    public function index()
    {
        $lista = Categoria::all();
        return response()->json($lista);
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'estado' => 'boolean'
        ]);

        $categoria = Categoria::create($datos);
        return response()->json($categoria, 201);
    }

    public function show($id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        return response()->json($categoria);
    }

    public function update(Request $request, $id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['error' => 'No se encontro'], 404);
        }

        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'estado' => 'boolean'
        ]);

        $categoria->update($datos);
        return response()->json($categoria);
    }

    public function destroy($id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        $categoria->delete();
        return response()->json(['mensaje' => 'Categoria eliminada']);
    }
}