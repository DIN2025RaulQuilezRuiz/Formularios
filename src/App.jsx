import './assets/index.css';
import Interpretes from "./pages/Interpretes.jsx";
import Home from './pages/Home.jsx';
import Peliculas from './pages/Largometrajes.jsx'
import Admin from './pages/Admin.jsx'
import PeliculaInformacion from './pages/LargometrajeInformacion.jsx'
import InterpreteInformacion from './pages/InterpreteInformacion.jsx';
import Formulario from './pages/Formulario.jsx';
import { Routes, Route, Navigate } from 'react-router-dom';
import Contenedor from './components/Contenedor.jsx';
import Header from './components/Header.jsx';


function App() {
  return (
    
  <>
  <Header/>
  <Routes>
    <Route element={<Contenedor/>}>
      <Route path='/' element={<Formulario/>}/>
      <Route path='/inicio' element={<Navigate to='/' />}/>
      <Route path='/peliculas' element={<Peliculas />}/>
      <Route path='/interpretes' element={<Interpretes />}/>
      <Route path='/admin' element={<Admin/>}/>
      <Route path='/peliculas/:id' element={<PeliculaInformacion/>}/>
      <Route path='/interprete/:id/:index' element={<InterpreteInformacion/>}/>
      <Route path='/formulario' element={<Formulario/>}/>
    </Route>

    <Route
      path="*"
      element={
        <Contenedor titulo="Página no encontrada">
          <p>La ruta no existe</p>
        </Contenedor>
      }/>
  </Routes>
  </>
  )
}

export default App
