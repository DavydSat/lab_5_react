import { useState, useEffect } from 'react';

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [formStatus, setFormStatus] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!sessionStorage.getItem('modalClosed')) {
                setIsOpen(true);
            }
        }, 500); // 1 хвилина

        return () => clearTimeout(timer);
    }, []);

    const closeModal = () => {
        setIsOpen(false);
        sessionStorage.setItem('modalClosed', 'true');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('loading');
        
        const form = e.target;
        const formData = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                setFormStatus('success');
                form.reset();
                setTimeout(() => {
                    closeModal();
                    setFormStatus('');
                }, 2000);
            } else {
                setFormStatus('error');
            }
        } catch (error) {
            setFormStatus('error');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl animate-slideIn">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400">Запрошення на співбесіду</h2>
                    <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                </div>
                
                <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-xl mb-5">
                    <p className="text-gray-700 dark:text-gray-300"> <strong>Залиште свої контакти і ми вам зателефонуємо</strong></p>
                </div>
                
                {formStatus === 'success' && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-4 text-center text-sm">
                        ✅ Дякуємо! Ваше повідомлення відправлено. Ми зв'яжемося з вами!
                    </div>
                )}
                
                {formStatus === 'error' && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 text-center text-sm">
                        ❌ Помилка! Спробуйте пізніше.
                    </div>
                )}
                
                <form action="https://formspree.io/f/xdayrgpy" method="POST" onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Ваше Ім'я" required 
                        className="w-full p-3 mb-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600" />
                    <input type="email" name="email" placeholder="Ваш Email" required 
                        className="w-full p-3 mb-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600" />
                    <input type="tel" name="phone" placeholder="Номер телефону" required 
                        className="w-full p-3 mb-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600" />
                    <textarea name="message" placeholder="Ваше повідомлення" rows="3"
                        className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600"></textarea>
                    
                    <button type="submit" disabled={formStatus === 'loading'}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50">
                        {formStatus === 'loading' ? '⏳ Відправка...' : '📩 Відправити'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;