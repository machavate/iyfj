// resources/js/Pages/Portfolio/Create.tsx
import React, { FormEvent } from 'react';
import { Inertia } from '@inertiajs/inertia';

const PortfolioCreate: React.FC = () => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        Inertia.post('/portfolio', formData);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6">Adicionar Item ao Portfólio</h1>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="mb-4">
                    <label className="block text-gray-700">Título</label>
                    <input
                        type="text"
                        name="title"
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Descrição</label>
                    <textarea
                        name="description"
                        className="w-full p-2 border rounded"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Imagem ou Vídeo</label>
                    <input
                        type="file"
                        name="media"
                        accept="image/jpeg,image/png,video/mp4"
                        className="w-full p-2 border rounded"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Salvar
                </button>
            </form>
        </div>
    );
};

export default PortfolioCreate;