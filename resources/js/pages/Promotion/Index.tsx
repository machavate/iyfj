import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

interface Promotion {
  id: number;
  title: string;
  image: string | null;
  description: string | null;
  price: number | null; // Allow null for safety
  created_at: string;
}

interface PromotionIndexProps {
  promotions: Promotion[];
}

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Promoções', href: '/promotion' },
];

function PromotionIndex({ promotions = [] }: PromotionIndexProps) {
  const { errors } = usePage().props;

  useEffect(() => {
    console.log('PromotionIndex props:', { promotions });
    if (errors && Object.keys(errors).length > 0) {
      alert('Erro ao carregar os dados das promoções. Tente novamente.');
    }
  }, [errors]);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Promoções" />
      <div className="flex h-full flex-1 flex-col gap-6 px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-3xl lg:max-w-5xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold">Lista de Promoções</h3>
            <Link
              href="/promotion/create"
              className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
            >
              Criar Promoção
            </Link>
          </div>
          {promotions.length === 0 ? (
            <p className="p-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">
              Nenhuma promoção encontrada.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Título</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Preço</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Data de Criação</th>
                    <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {promotions.map((promotion) => (
                    <tr
                      key={promotion.id}
                      className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{promotion.title}</td>
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">
                        {promotion.price !== null
                          ? new Intl.NumberFormat('pt-MZ', {
                              style: 'currency',
                              currency: 'MZN',
                            }).format(Number(promotion.price))
                          : 'N/A'}
                      </td>
                      <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{promotion.created_at}</td>
                      <td className="p-3 sm:p-4 flex gap-2">
                        <Link
                          href={`/promotion/${promotion.id}/edit`}
                          className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
                        >
                          Editar
                        </Link>
                        <Link
                          href={`/promotion/${promotion.id}`}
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

export default PromotionIndex;