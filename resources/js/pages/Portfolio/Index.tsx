import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

interface Portfolio {
  id: number;
  title: string;
  media: string | null;
  description: string | null;
  created_at: string;
}

interface PortfolioIndexProps {
  portfolios: Portfolio[];
}

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Portfólios', href: '/portfolio' },
];

function PortfolioIndex({ portfolios = [] }: PortfolioIndexProps) {
  const { errors } = usePage().props;

  useEffect(() => {
    console.log('PortfolioIndex props:', { portfolios });
    if (errors && Object.keys(errors).length > 0) {
      alert('Erro ao carregar os dados dos portfólios. Tente novamente.');
    }
  }, [errors]);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Portfólios" />
      <div className="flex h-full flex-1 flex-col gap-6 px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-3xl lg:max-w-5xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold">Lista de Portfólios</h3>
            <Link
              href="/portfolio/create"
              className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
            >
              Criar Portfólio
            </Link>
          </div>
          {portfolios.length === 0 ? (
            <p className="p-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">
              Nenhum portfólio encontrado.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Título</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Mídia</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Data de Criação</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolios.map((portfolio) => (
                    <tr
                      key={portfolio.id}
                      className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{portfolio.title}</td>
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">
                        {portfolio.media ? (
                          portfolio.media.endsWith('.mp4') ? (
                            <video
                              src={`/storage/${portfolio.media}`}
                              controls
                              className="w-24 h-24 object-cover rounded"
                            />
                          ) : (
                            <img
                              src={`/storage/${portfolio.media}`}
                              alt={portfolio.title}
                              className="w-24 h-24 object-cover rounded"
                            />
                          )
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{portfolio.created_at}</td>
                      <td className="p-3 sm:p-4 flex gap-2">
                        <Link
                          href={`/portfolio/${portfolio.id}/edit`}
                          className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
                        >
                          Editar
                        </Link>
                        <Link
                          href={`/portfolio/${portfolio.id}`}
                          method="delete"
                          as="button"
                          className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-red-600 text-white rounded hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-sm sm:text-base"
                        >
                          Excluir
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default PortfolioIndex;