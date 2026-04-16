import { useState, useEffect } from "react";

function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [editandoId, setEditandoId] = useState(null);

    useEffect(() => {
        cargarProveedores();
    }, []);
    const cargarProveedores = () => {
        fetch("http://localhost:8000/api/proveedores")
            .then((res) => res.json())
            .then((data) => setProveedores(data))
            .catch((err) => console.log("error", err));    
    };
    const guardar = () => {
        if (nombre === "" ) {
            alert("Escribi un nombre");
            return;
        }

        const datos = { nombre: nombre, telefono: telefono, estado: true };

        if (editandoId === null) {
            fetch("http://localhost:8000/api/proveedores", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datos)
            })
                .then((res) => res.json())
                .then(() => {
                    setNombre("");
                    setTelefono("");
                    cargarProveedores();
                });
        } else {
            fetch("http://localhost:8000/api/proveedores/" + editandoId, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datos)
            })
                .then((res) => res.json())
                .then(() => {
                    setNombre("");
                    setTelefono("");
                    setEditandoId(null);
                    cargarProveedores();
                });
        }
    };

    const editar = (p) => {
        setNombre(p.nombre);
        setTelefono(p.telefono || "");
        setEditandoId(p.id);
    };

    const eliminar = (id) => {
        if (!confirm("Seguro que quires eliminar?")) return;
        fetch("http://localhost:8000/api/proveedores/" + id, {
            method: "DELETE"
        })
            .then((res) => res.json())
            .then(() => cargarProveedores());
    };

    return (
        <div className="container mt-4">
            <h2>Proveedores</h2>

            <div className="row mb-3">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Nombre del proveedor"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Teléfono del proveedor"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                    />
                </div>
            </div>

            <button className="btn btn-primary" onClick={guardar}>
                {editandoId === null ? "Guardar" : "Actualizar"}
            </button>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {proveedores.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.nombre}</td>
                            <td>{p.telefono}</td>
                            <td>
                                <button className="btn btn-warning btn-sm" onClick={() => editar(p)}>
                                    Editar
                                </button>
                                {' '}
                                <button className="btn btn-danger btn-sm" onClick={() => eliminar(p.id)}>
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Proveedores;