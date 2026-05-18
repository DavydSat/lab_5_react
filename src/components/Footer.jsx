import { useState, useEffect } from 'react';

function Footer() {
    const [systemInfo, setSystemInfo] = useState('');

    useEffect(() => {
        // Отримуємо інформацію про систему
        const info = {
            platform: navigator.platform,
            browser: navigator.userAgent,
            time: new Date().toLocaleString()
        };
        
        // Зберігаємо в localStorage
        localStorage.setItem('userSystem', JSON.stringify(info));
        
        // Отримуємо з localStorage
        const savedData = localStorage.getItem('userSystem');
        const parsedData = savedData ? JSON.parse(savedData) : info;
        
        setSystemInfo(`ОС: ${parsedData.platform} | Браузер: ${parsedData.browser.split(' ').slice(0,3).join(' ')}`);
    }, []);

    return (
        <footer className="text-center mt-10 py-6 border-t border-gray-200 text-gray-500 text-sm bg-gray-50 rounded-lg">
            <div className="storage-info text-xs text-gray-400 mb-2">{systemInfo}</div>
            <p>© 2026 Сацьків Давид. Всі права захищені.</p>
            <p className="mt-2">
                <a href="#top" className="text-indigo-500 hover:text-purple-600 transition-colors">↑ Повернутися нагору ↑</a>
            </p>
        </footer>
    );
}

export default Footer;