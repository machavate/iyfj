// resources/js/Pages/Promotion/Index.tsx
import React from 'react';
import { Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';


interface Promotion {
    id: number;
    title: string;
    image: string | null;
    description: string | null;
    price: number;
}

interface Props {
    promotions: Promotion[];
}

const PromotionIndex: React.FC<Props> = ({ promotions }) => {
    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja excluir esta promoção?')) {
            Inertia.delete(`/promotion/${id}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6">Promoções</h1>
            <Link href="/promotion/create" className="mb-4 inline-block bg-blue-500 text-white p-2 rounded">
                Adicionar Promoção
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {promotions.map((promotion) => (
                    <div key={promotion.id} className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">{promotion.title}</h2>
                        {promotion.image && (
                            <img src={`/storage/${promotion.image}`} alt={promotion.title} className="w-full mt-2" />
                        )}
                        <p className="mt-2">{promotion.description}</p>
                        <p className="mt-2 font-bold">R$ {promotion.price.toFixed(2)}</p>
                        <div className="mt-4 flex space-x-2">
                            <Link
                                href={`/promotion/${promotion.id}/edit`}
                                className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600"
                            >
                                Editar
                            </Link>
                            <button
                                onClick={() => handleDelete(promotion.id)}
                                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                            >
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PromotionIndex;