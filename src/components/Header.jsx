function Header({ toggleTheme, theme }) {
    return (
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 shadow-xl rounded-b-2xl transition-all duration-300">
            <div className="container mx-auto text-center">
                <h1 className="text-5xl font-bold mb-3">Сацьків Давид</h1>
                <p className="text-xl opacity-90">Студент | Кібербезпека</p>
                <button 
                    onClick={toggleTheme}
                    className="mt-4 px-6 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300"
                >
                    {theme === 'light' ? '🌙 Темний режим' : '☀️ Світлий режим'}
                </button>
            </div>
        </header>
    );
}

export default Header;