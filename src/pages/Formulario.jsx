import { useState } from 'react';

function FormularioEstadoAgrupado() {

  const [formData, setFormData] = useState({
    nombre: "", interprete: "", anio: "", genero:"", estanteria:"", prestado: false});

    const [error, setError] = useState(null);
  const handleChange = (e) => {
    console.log(formData); // Para ver el estado en cada cambio

    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  function handleSubmit(e) { 
    e.preventDefault();

    if (!formData.nombre || !formData.interprete || !formData.anio || !formData.estanteria) {
      setError("Rellene todos los campos.")
      return;
    }

    if (formData.nombre.length < 5) {
      setError("El nombre debe tener al menos 5 caracteres.");
      return;
    }

    if (formData.interprete.length < 5) {
      setError("El interprete debe tener al menos 5 caracteres.");
      return;
    }

    if (!formData.anio.match(/^\d{4}$/)) {
      setError("El año debe ser un año de 4 díjitos.");
      return;
    }

    if (formData.genero === "") {
      setError("Debe seleccionar un género.");
      return;
    }

    if (!formData.estanteria.match(/^ES-\d{3}[A-Z]{2}$/)){
      setError("La estantería debe tener el formato ES-001AA.");
      return;
    }

    setError("");
    console.log("Datos enviados:", formData);
  };

  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form 
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md"
        noValidate
      >
        <div className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
          Formulario &quot;Tienda de música&quot;
        </div>

        <div className="mb-4">
          <label 
            htmlFor="nombre" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre:
          </label>
          <input
            id="nombre"
            type="text"
            value={formData.nombre} 
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div className="mb-6">
          <label 
            htmlFor="interprete" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Interprete:
          </label>
          <input 
            id="interprete"
            type="text"
            value={formData.interprete} 
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div className="mb-6">
          <label 
            htmlFor="anio" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Año:
          </label>
          <input 
            id="anio"
            type="number"
            value={formData.anio}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div className="mb-6">
          <label 
            htmlFor="genero" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Genero:
          </label>
          <select 
            id="genero"
            type="text"
            value={formData.genero}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          >
            <option value="" disabled>Selecciona un genero</option>
            <option value="rock">Rock</option>
            <option value="progressive">Progressive</option>
            <option value="punk">Punk</option>
            <option value="trash">Trash</option>
          </select>
        </div>

        <div className="mb-6">
          <label 
            htmlFor="estanteria" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Estanteria:
          </label>
          <input 
            id="estanteria"
            type="text"
            value={formData.estanteria}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div className="mb-6">
          <label 
            htmlFor="prestado" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Prestado:
          </label>
          <input 
            id="prestado"
            type="checkbox"
            checked={formData.prestado}
            onChange={(e) => setFormData({
                ...formData, 
                prestado: e.target.checked
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>
            
        <div>
          {error && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error}</p>}
        </div>
        <div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition duration-150 ease-in-out"
          >
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}
export default FormularioEstadoAgrupado;