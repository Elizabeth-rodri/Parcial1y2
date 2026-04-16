import { useState, useEffect } from 'react';

function Marcas() {
  const [marcas, setMarcas] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  // cargar marcas al inicio
  useEffect(() => {
    cargarMarcas();
  }, []);

  // traer las marcas del backend
  const cargarMarcas = () => {
    fetch('http://localhost:8000/api/marcas')
      .then(res => res.json())
      .then(data => {
        setMarcas(data);
        console.log(data);
      })
      .catch(err => console.log('error', err));
  };

  // guardar o actualizar
  const guardar = () => {
    if (nombre === '') {
      alert('Escribi un nombre');
      return;
    }

    if (editandoId === null) {
      // crear nueva
      fetch('http://localhost:8000/api/marcas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, estado: true })
      })
        .then(res => res.json())
        .then(() => {
          setNombre('');
          cargarMarcas();
        });
    } else {
      // actualizar
      fetch('http://localhost:8000/api/marcas/' + editandoId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, estado: true })
      })
        .then(res => res.json())
        .then(() => {
          setNombre('');
          setEditandoId(null);
          cargarMarcas();
        });
    }
  };

  // cuando doy clic en editar
  const editar = (marca) => {
    setNombre(marca.nombre);
    setEditandoId(marca.id);
  };

  // eliminar marca
  const eliminar = (id) => {
    if (!confirm('Seguro que queres eliminar?')) return;
    fetch('http://localhost:8000/api/marcas/' + id, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(() => cargarMarcas());
  };

  return (
    <div className="container mt-4">
      <h2>Marcas</h2>

      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre de la marca"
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
          {marcas.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.nombre}</td>
              <td>
                <button className="btn btn-warning btn-sm" onClick={() => editar(m)}>Editar</button>
                {' '}
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(m.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Marcas;