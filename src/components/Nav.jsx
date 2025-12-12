import { NavLink } from "react-router-dom";
import {useState} from "react";

function Navigate() {
    const [open, setOpen] = useState(false)
    return(
        <>
            <button className="burger-button" onClick={() => setOpen(!open)}>
                ☰
            </button>
            <nav className={open ? "block" : "hidden"}>
                <NavLink to='/' onClick={() => setOpen(false)}>Inicio</NavLink>
                <NavLink to='/peliculas' onClick={() => setOpen(false)}>Peliculas</NavLink>
                <NavLink to='/interpretes' onClick={() => setOpen(false)}>Interpretes</NavLink>
                <NavLink to='/admin' onClick={() => setOpen(false)}>Admin</NavLink>
                <NavLink to='/formulario' onClick={() => setOpen(false)}>Formulario</NavLink>
            </nav>
        </>
    )
}

export default Navigate