import { useState } from 'react';
import Marcas from './componentes/marcas';
import Categorias from './componentes/Categorias';
import Proveedores from './componentes/Proveedores';
import Productos from './componentes/Prodructos';

function App() {
  const [pantalla, setPantalla] = useState('marcas');

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Parcial - Sistema</span>
          <div>
            <button className="btn btn-outline-light btn-sm me-2" onClick={() => setPantalla('marcas')}>
              Marcas
            </button>
            <button className="btn btn-outline-light btn-sm me-2" onClick={() => setPantalla('categorias')}>
              Categorias
            </button>
            <button className="btn btn-outline-light btn-sm" onClick={() => setPantalla('proveedores')}>
              Proveedores
            </button>
            <button className="btn btn-outline-light btn-sm ms-2" onClick={() => setPantalla('productos')}>
              Productos
            </button>
          </div>
        </div>
      </nav>

      {pantalla === 'marcas' && <Marcas />}
      {pantalla === 'categorias' && <Categorias />}
      {pantalla === 'proveedores' && <Proveedores />}
      {pantalla === 'productos' && <Productos />}
    </div>
  );
}

export default App;