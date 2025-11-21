import peliculas from "../data/peliculas.js";
import { useNavigate, useParams } from 'react-router-dom';

function DetalleInterprete(){

  const { id, index } = useParams();
  const navigate = useNavigate(); 

  const peliculaEncontrada = peliculas.find(p => p.id == id);

  let interprete = null;
  if (peliculaEncontrada && peliculaEncontrada.actores[index]) {
    interprete = peliculaEncontrada.actores[index];
  }

  return (
    <div className="contenedor__detalle p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">{interprete.nombre}</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <img 
          src={interprete.imagen} 
          alt={`Foto de ${interprete.nombre}`} 
          className="w-full md:w-1/3 object-cover rounded-lg shadow-lg"
        />
        
        <div className="md:w-2/3">
          
          <h2 className="text-xl font-semibold mb-2">Biografía:</h2>
          <p className="mb-4">{interprete.biografia}</p>
          <button 
                onClick={() => navigate(-1)} 
                className="mb-6 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-150"
            >
                Volver
            </button>
        </div>
      </div>
    </div>
  );
}

export default DetalleInterprete;
