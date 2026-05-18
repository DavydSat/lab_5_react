import { useState, useEffect } from 'react';

function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const variantNumber = 15; // Ваш номер варіанту
        
        fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`)
            .then(response => {
                if (!response.ok) throw new Error('Помилка завантаження');
                return response.json();
            })
            .then(data => {
                setReviews(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <section className="mb-10">
            <h2 className="text-2xl font-bold text-purple-600 mb-4">Відгуки роботодавців</h2>
            <p className="text-gray-500">Завантаження відгуків...</p>
        </section>
    );

    if (error) return (
        <section className="mb-10">
            <h2 className="text-2xl font-bold text-purple-600 mb-4">Відгуки роботодавців</h2>
            <p className="text-red-500">Помилка: {error}</p>
        </section>
    );

    return (
        <section className="mb-10" id="reviews">
            <h2 className="text-2xl font-bold text-purple-600 mb-4 border-l-4 border-purple-500 pl-4">Відгуки роботодавців</h2>
            <div className="space-y-4">
                {reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                            <b className="text-indigo-500 text-sm break-all">{review.email}</b>
                            <span className="text-xs text-gray-400">ID: {review.id}</span>
                        </div>
                        <p className="text-gray-600 text-sm">{review.body}</p>
                        <hr className="mt-3 border-gray-200" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;