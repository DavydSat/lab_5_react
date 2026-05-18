import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
    const [theme, setTheme] = useState('light');

    // Автоматичне перемикання теми за часом доби
    useEffect(() => {
        const hours = new Date().getHours();
        const isDay = hours >= 7 && hours < 21;
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme) {
            setTheme(savedTheme);
        } else {
            setTheme(isDay ? 'light' : 'dark');
        }
    }, []);

    // Застосування теми до body
    useEffect(() => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
        } else {
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <div className={theme === 'dark' ? 'dark-mode' : ''}>
            <div className="min-h-screen transition-all duration-300">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="container mx-auto px-4 py-8 max-w-4xl bg-white dark:bg-gray-800 shadow-xl rounded-2xl mt-8 mb-8 transition-all duration-300">
                    <About />
                    <Experience />
                    <Education />
                    <Reviews />
                </main>
                <Footer />
                <ContactForm />
            </div>
        </div>
    );
}

export default App;