// resources/js/Pages/Portfolio/Edit.tsx
import React, { FormEvent } from 'react';
import { Inertia } from '@inertiajs/inertia';

interface Portfolio {
    id: number;
    title: string;
    media: string | null;
    description: string | null;
}

interface Props {
    portfolio: Portfolio;
}

const PortfolioEdit: React.FC<Props> = ({ portfolio }) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        Inertia.put(`/portfolio/${portfolio.id}`, formData);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6">Editar Item do Portfólio</h1>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="mb-4">
                    <label className="block text-gray-700">Título</label>
                    <input
                        type="text"
                        name="title"
                        defaultValue={portfolio.title}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Descrição</label>
                    <textarea
                        name="description"
                        defaultValue={portfolio.description || ''}
                        className="w-full p-2 border rounded"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Imagem ou Vídeo Atual</label>
                    {portfolio.media && (
                        portfolio.media.endsWith('.mp4') ? (
                            <video src={`/storage/${portfolio.media}`} controls className="w-full mt-2 max-w-xs" />
                        ) : (
                            <img src={`/storage/${portfolio.media}`} alt={portfolio.title} className="w-full mt-2 max-w-xs" />
                        )
                    )}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Nova Imagem ou Vídeo</label>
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
                    Atualizar
                </button>
            </form>
        </div>
    );
};

export default PortfolioEdit;