// resources/js/Pages/Promotion/Edit.tsx
import React, { FormEvent } from 'react';
import { Inertia } from '@inertiajs/inertia';

interface Promotion {
    id: number;
    title: string;
    image: string | null;
    description: string | null;
    price: number;
}

interface Props {
    promotion: Promotion;
}

const PromotionEdit: React.FC<Props> = ({ promotion }) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        Inertia.put(`/promotion/${promotion.id}`, formData);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6">Editar Promoção</h1>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="mb-4">
                    <label className="block text-gray-700">Título</label>
                    <input
                        type="text"
                        name="title"
                        defaultValue={promotion.title}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Descrição</label>
                    <textarea
                        name="description"
                        defaultValue={promotion.description || ''}
                        className="w-full p-2 border rounded"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Preço</label>
                    <input
                        type="number"
                        name="price"
                        step="0.01"
                        defaultValue={promotion.price}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Imagem Atual</label>
                    {promotion.image && (
                        <img src={`/storage/${promotion.image}`} alt={promotion.title} className="w-full mt-2 max-w-xs" />
                    )}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Nova Imagem</label>
                    <input
                        type="file"
                        name="image"
                        accept="image/jpeg,image/png"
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

export default PromotionEdit;