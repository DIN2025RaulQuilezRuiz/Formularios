import peliculas from "../data/peliculas.js"
import { useParams } from 'react-router-dom';

function DetallePelicula() {
    const {id} = useParams()
    const pelicula = peliculas.find(p => p.id === id)
    return(
        <>
            <p>pelicula.nombre</p>
        </>
    )
}

export default DetallePelicula