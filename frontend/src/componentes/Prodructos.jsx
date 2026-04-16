import { useState, useEffect } from 'react';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [proveedores, setProveedores] = useState([]);

  // campos del formulario
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [marcaId, setMarcaId] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [proveedorId, setProveedorId] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    cargarProductos();
    cargarMarcas();
    cargarCategorias();
    cargarProveedores();
  }, []);

  const cargarProductos = () => {
    fetch('http://localhost:8000/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.log('error', err));
  };

  const cargarMarcas = () => {
    fetch('http://localhost:8000/api/marcas')
      .then(res => res.json())
      .then(data => setMarcas(data));
  };

  const cargarCategorias = () => {
    fetch('http://localhost:8000/api/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data));
  };

  const cargarProveedores = () => {
    fetch('http://localhost:8000/api/proveedores')
      .then(res => res.json())
      .then(data => setProveedores(data));
  };

  // limpiar el formulario
  const limpiar = () => {
    setNombre('');
    setDescripcion('');
    setPrecio('');
    setMarcaId('');
    setCategoriaId('');
    setProveedorId('');
    setEditandoId(null);
  };

  const guardar = () => {
    // validar que no esten vacios
    if (nombre === '' || precio === '' || marcaId === '' || categoriaId === '' || proveedorId === '') {
      alert('Llena todos los campos');
      return;
    }

    const datos = {
      nombre: nombre,
      descripcion: descripcion,
      precio: precio,
      marca_id: marcaId,
      categoria_id: categoriaId,
      proveedor_id: proveedorId
    };

    if (editandoId === null) {
      // crear
      fetch('http://localhost:8000/api/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      })
        .then(res => res.json())
        .then(() => {
          limpiar();
          cargarProductos();
        });
    } else {
      // actualizar
      fetch('http://localhost:8000/api/productos/' + editandoId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      })
        .then(res => res.json())
        .then(() => {
          limpiar();
          cargarProductos();
        });
    }
  };

  const editar = (p) => {
    setNombre(p.nombre);
    setDescripcion(p.descripcion || '');
    setPrecio(p.precio);
    setMarcaId(p.marca_id);
    setCategoriaId(p.categoria_id);
    setProveedorId(p.proveedor_id);
    setEditandoId(p.id);
  };

  const eliminar = (id) => {
    if (!confirm('Seguro que queres eliminar?')) return;
    fetch('http://localhost:8000/api/productos/' + id, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(() => cargarProductos());
  };

  return (
    <div className="container mt-4">
      <h2>Productos</h2>

      <div className="card p-3 mb-3">
        <div className="row">
          <div className="col-md-6 mb-2">
            <label>Nombre</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="col-md-6 mb-2">
            <label>Precio</label>
            <input
              type="number"
              className="form-control"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
          </div>
          <div className="col-md-12 mb-2">
            <label>Descripcion</label>
            <textarea
              className="form-control"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
          </div>
          <div className="col-md-4 mb-2">
            <label>Marca</label>
            <select className="form-control" value={marcaId} onChange={(e) => setMarcaId(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              {marcas.map(m => (
                <option key={m.id} value={m.id}>{m.nombre}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4 mb-2">
            <label>Categoria</label>
            <select className="form-control" value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              {categorias.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4 mb-2">
            <label>Proveedor</label>
            <select className="form-control" value={proveedorId} onChange={(e) => setProveedorId(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              {proveedores.map(pr => (
                <option key={pr.id} value={pr.id}>{pr.nombre}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-2">
          <button className="btn btn-primary" onClick={guardar}>
            {editandoId === null ? 'Guardar' : 'Actualizar'}
          </button>
          {' '}
          {editandoId !== null && (
            <button className="btn btn-secondary" onClick={limpiar}>Cancelar</button>
          )}
        </div>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Marca</th>
            <th>Categoria</th>
            <th>Proveedor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>{p.marca ? p.marca.nombre : ''}</td>
              <td>{p.categoria ? p.categoria.nombre : ''}</td>
              <td>{p.proveedor ? p.proveedor.nombre : ''}</td>
              <td>
                <button className="btn btn-warning btn-sm" onClick={() => editar(p)}>Editar</button>
                {' '}
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Productos;