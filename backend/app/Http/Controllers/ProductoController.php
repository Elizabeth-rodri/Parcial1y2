<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Producto;

class ProductoController extends Controller
{
    // traer todos los productos con sus relaciones
    public function index()
    {
        $lista = Producto::with(['categoria', 'marca', 'proveedor'])->get();
        return response()->json($lista);
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'precio' => 'required|numeric',
            'categoria_id' => 'required|exists:categorias,id',
            'marca_id' => 'required|exists:marcas,id',
            'proveedor_id' => 'required|exists:proveedores,id'
        ]);

        $producto = Producto::create($datos);
        return response()->json($producto, 201);
    }

    public function show($id)
    {
        $producto = Producto::with(['categoria', 'marca', 'proveedor'])->find($id);
        if (!$producto) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        return response()->json($producto);
    }

    public function update(Request $request, $id)
    {
        $producto = Producto::find($id);
        if (!$producto) {
            return response()->json(['error' => 'No se encontro'], 404);
        }

        $datos = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'precio' => 'required|numeric',
            'categoria_id' => 'required|exists:categorias,id',
            'marca_id' => 'required|exists:marcas,id',
            'proveedor_id' => 'required|exists:proveedores,id'
        ]);

        $producto->update($datos);
        return response()->json($producto);
    }

    public function destroy($id)
    {
        $producto = Producto::find($id);
        if (!$producto) {
            return response()->json(['error' => 'No se encontro'], 404);
        }
        $producto->delete();
        return response()->json(['mensaje' => 'Producto eliminado']);
    }
}