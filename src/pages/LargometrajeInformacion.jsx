
import peliculas from "../data/peliculas.js";
import { useNavigate, useParams, Link } from 'react-router-dom';
import Modelo from "../components/Modelo.jsx";

function DetallePelicula() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pelicula = peliculas.find(p => p.id === Number(id));

  if (!pelicula) {
    return <h2>Película no encontrada</h2>;
  }

  const { nombre, cartelera, resumen, actores } = pelicula;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-2xl">

      <header>
        <h1 className="text-4xl font-extrabold mb-6 text-center text-indigo-700 border-b-2 border-indigo-200 pb-3">
          {nombre}
        </h1>
      </header>

      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-150 shadow-md"
      >
        &larr; Volver
      </button>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-10">

        <figure className="md:col-span-1 flex justify-center">
          <img 
            src={cartelera} 
            alt={`Cartel de ${nombre}`} 
            className="w-full max-w-xs rounded-xl shadow-2xl"
          />
        </figure>

        <article className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-3 text-gray-800">Sinopsis</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {resumen}
          </p>
        </article>
      </section>


      <section className="mt-8 pt-6 border-t border-gray-200">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Actores
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {actores.map((actor, index) => (
            <Link
              key={index}
              to={`/interprete/${pelicula.id}/${index}`} 
            >
              <Modelo
                nombre={actor.nombre}
                foto={actor.imagen}
                esNota10={pelicula.nota === 10} 
              >
                {actor.biografia}
              </Modelo>
            </Link>
          ))}

        </div>
      </section>
      
    </div>
  );
}

export default DetallePelicula;