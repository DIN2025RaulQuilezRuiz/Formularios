import { Link } from 'react-router-dom';
import '../assets/index.css'
import Modelo from "../components/Modelo.jsx"
import peliculas from "../data/peliculas.js";

function Largometrajes() {
  return (
    
    <>
      
      <h1 className="contenedor__h1">
        Listado de peliculas disponibles:
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 w-full mt-8">
        
          {peliculas.map((pelicula, index) =>
            
            <Link to={`/peliculas/${pelicula.id}`}>
              <Modelo
                key={index}
                nombre={pelicula.nombre}
                foto={pelicula.cartelera}
              >
                {pelicula.clasificacion}
              </Modelo>
            </Link>
          )}

        </div>
    </>
  )
}

export default Largometrajes