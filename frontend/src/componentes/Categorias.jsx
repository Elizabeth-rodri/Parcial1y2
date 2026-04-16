import { useState, useEffect } from 'react';

function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = () => {
    fetch('http://localhost:8000/api/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(err => console.log('error', err));
  };

  const guardar = () => {
    if (nombre === '') {
      alert('Escribi un nombre');
      return;
    }

    if (editandoId === null) {
      fetch('http://localhost:8000/api/categorias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, estado: true })
      })
        .then(res => res.json())
        .then(() => {
          setNombre('');
          cargarCategorias();
        });
    } else {
      fetch('http://localhost:8000/api/categorias/' + editandoId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, estado: true })
      })
        .then(res => res.json())
        .then(() => {
          setNombre('');
          setEditandoId(null);
          cargarCategorias();
        });
    }
  };

  const editar = (cat) => {
    setNombre(cat.nombre);
    setEditandoId(cat.id);
  };

  const eliminar = (id) => {
    if (!confirm('Seguro que queres eliminar?')) return;
    fetch('http://localhost:8000/api/categorias/' + id, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(() => cargarCategorias());
  };

  return (
    <div className="container mt-4">
      <h2>Categorias</h2>

      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre de la categoria"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary" onClick={guardar}>
            {editandoId === null ? 'Guardar' : 'Actualizar'}
          </button>
        </div>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nombre}</td>
              <td>
                <button className="btn btn-warning btn-sm" onClick={() => editar(c)}>Editar</button>
                {' '}
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(c.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Categorias;