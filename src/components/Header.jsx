import Nav from './Nav'

function Header(){
    return(
        <header className="w-full bg-white shadow-md sticky top-0 z-50 max-w-7xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold text-gray-800">
                Películas
            </h1>

            <Nav/>
        </header>
    )
}

export default Header