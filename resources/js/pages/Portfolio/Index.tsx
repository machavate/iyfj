// resources/js/Pages/Portfolio/Index.tsx
import React from 'react';
import { Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';


interface Portfolio {
  id: number;
  title: string;
  media: string | null;
  description: string | null;
}

interface Props {
  portfolios: Portfolio[];
}

const PortfolioIndex: React.FC<Props> = ({ portfolios }) => {
  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      Inertia.delete(`/portfolio/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Portfólio</h1>
      <Link href="/portfolio/create" className="mb-4 inline-block bg-blue-500 text-white p-2 rounded">
        Adicionar Item
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolios.map((portfolio) => (
          <div key={portfolio.id} className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{portfolio.title}</h2>
            {portfolio.media && (
              portfolio.media.endsWith('.mp4') ? (
                <video src={`/storage/${portfolio.media}`} controls className="w-full mt-2" />
              ) : (
                <img src={`/storage/${portfolio.media}`} alt={portfolio.title} className="w-full mt-2" />
              )
            )}
            <p className="mt-2">{portfolio.description}</p>
            <div className="mt-4 flex space-x-2">
              <Link
                href={`/portfolio/${portfolio.id}/edit`}
                className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600"
              >
                Editar
              </Link>
              <button
                onClick={() => handleDelete(portfolio.id)}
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

export default PortfolioIndex;