import '../assets/index.css'
import { Link } from 'react-router-dom';
import Modelo from "../components/Modelo.jsx"
import peliculas from "../data/peliculas.js";

function Interpretes() {
  return (
      <>
      <h1 className="contenedor__h1">
        Listado de interpretes disponibles:
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 w-full mt-8">
        
          {peliculas.map((pelicula) =>
            pelicula.actores.map((interprete, index) =>
              <Link 
                key={`${pelicula.id}-${index}`}
                to={`/interprete/${pelicula.id}/${index}`}
              >
                <Modelo
                  nombre={interprete.nombre}
                  foto={interprete.imagen}
                  esNota10={pelicula.nota === 10}
                >
                  {interprete.biografia}
                </Modelo>
              </Link>
          ))}
        </div>
        </>
  )
}

export default Interpretes