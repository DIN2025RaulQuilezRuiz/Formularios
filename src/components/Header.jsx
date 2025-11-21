import Nav from './Nav'

function Header(){
    return(
        <header className="w-full bg-white shadow-md fixed top-0 z-50 flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold text-gray-800">
                Películas
            </h1>
            <Nav/>
        </header>
    )
}

export default Header