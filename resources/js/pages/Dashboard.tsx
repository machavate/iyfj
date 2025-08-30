import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface DashboardProps {
  portfolioCount?: number;
  recentPortfolios?: Array<{
    id: number;
    title: string;
    media: string | null;
    description: string | null;
    created_at: string;
  }>;
  promotionCount?: number;
  averagePromotionPrice?: number;
  recentPromotions?: Array<{
    id: number;
    title: string;
    image: string | null;
    description: string | null;
    price: number;
    created_at: string;
  }>;
  portfolioChartData?: Record<string, number>;
  promotionsChartData?: Record<string, number>;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
];

function Dashboard({
  portfolioCount = 0,
  recentPortfolios = [],
  promotionCount = 0,
  averagePromotionPrice = 0,
  recentPromotions = [],
  portfolioChartData = {},
  promotionsChartData = {},
}: DashboardProps) {
  const { errors } = usePage().props;
  useEffect(() => {
    console.log('Dashboard props:', {
      portfolioCount,
      recentPortfolios,
      promotionCount,
      averagePromotionPrice,
      recentPromotions,
      portfolioChartData,
      promotionsChartData,
    });
    if (errors && Object.keys(errors).length > 0) {
      alert('Erro ao carregar os dados do dashboard. Tente novamente.');
    }
  }, [errors]);

  // Prepare chart data with fallback
  const hasChartData =
    portfolioChartData &&
    promotionsChartData &&
    (Object.keys(portfolioChartData).length > 0 || Object.keys(promotionsChartData).length > 0);
  const months = hasChartData
    ? Array.from(new Set([...Object.keys(portfolioChartData), ...Object.keys(promotionsChartData)])).sort()
    : [];
  const chartData = {
    labels: months.length > 0 ? months : ['Sem dados'],
    datasets: [
      {
        label: 'Portfólios',
        data: months.length > 0 ? months.map((month) => portfolioChartData[month] || 0) : [0],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
      {
        label: 'Promoções',
        data: months.length > 0 ? months.map((month) => promotionsChartData[month] || 0) : [0],
        backgroundColor: 'rgba(236, 72, 153, 0.5)',
        borderColor: 'rgba(236, 72, 153, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: 'Portfólios e Promoções por Mês' },
    },
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />
      <div className="flex h-full flex-1 flex-col gap-6 px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-3xl lg:max-w-5xl mx-auto">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 z-10">
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md min-h-[150px]">
            <h3 className="text-base sm:text-lg font-semibold mb-2">Total de Portfólios</h3>
            <p className="text-2xl sm:text-3xl font-bold">{portfolioCount}</p>
            <Link
              href="/portfolio"
              className="mt-2 inline-block text-blue-600 dark:text-blue-400 hover:underline text-sm sm:text-base"
            >
              Ver Portfólios
            </Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md min-h-[150px]">
            <h3 className="text-base sm:text-lg font-semibold mb-2">Total de Promoções</h3>
            <p className="text-2xl sm:text-3xl font-bold">{promotionCount}</p>
            <Link
              href="/promotion"
              className="mt-2 inline-block text-blue-600 dark:text-blue-400 hover:underline text-sm sm:text-base"
            >
              Ver Promoções
            </Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md min-h-[150px]">
            <h3 className="text-base sm:text-lg font-semibold mb-2">Preço Médio de Promoções</h3>
            <p className="text-2xl sm:text-3xl font-bold">
              {new Intl.NumberFormat('pt-MZ', {
                style: 'currency',
                currency: 'MZN',
              }).format(averagePromotionPrice)}
            </p>
          </div>
        </div>

        {/* Recent Items */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <h3 className="text-base sm:text-lg font-semibold p-4 border-b border-gray-200 dark:border-gray-700">
              Portfólios Recentes
            </h3>
            {recentPortfolios.length === 0 ? (
              <p className="p-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">
                Nenhum portfólio recente.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm sm:text-base">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Título</th>
                      <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Data de Criação</th>
                      <th className="p-3 sm:p-4 font-semibold text-gray-900 dark:text-gray-100">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentPortfolios.map((portfolio) => (
                      <tr
                        key={portfolio.id}
                        className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                      >
                        <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{portfolio.title}</td>
                        <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{portfolio.created_at}</td>
                        <td className="p-3 sm:p-4">
                          <Link
                            href={`/portfolio/${portfolio.id}/edit`}
                            className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
                          >
                            Editar
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <h3 className="text-base sm:text-lg font-semibold p-4 border-b border-gray-200 dark:border-gray-700">
              Promoções Recentes
            </h3>
            {recentPromotions.length === 0 ? (
              <p className="p-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">
                Nenhuma promoção recente.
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
                    {recentPromotions.map((promotion) => (
                      <tr
                        key={promotion.id}
                        className="border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                      >
                        <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{promotion.title}</td>
                        <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">
                          {new Intl.NumberFormat('pt-MZ', {
                            style: 'currency',
                            currency: 'MZN',
                          }).format(promotion.price)}
                        </td>
                        <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100">{promotion.created_at}</td>
                        <td className="p-3 sm:p-4">
                          <Link
                            href={`/promotion/${promotion.id}/edit`}
                            className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm sm:text-base"
                          >
                            Editar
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

        {/* Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md h-[300px] sm:h-[350px] lg:h-[400px]">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Estatísticas Mensais</h3>
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </AppLayout>
  );
}

export default Dashboard;