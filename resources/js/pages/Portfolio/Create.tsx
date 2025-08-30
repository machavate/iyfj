import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent, useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Portfólios', href: '/portfolio' },
  { title: 'Criar Item do Portfólio', href: '/portfolio/create' },
];

interface FormData {
  title: string;
  description: string | null;
  media: File | null;
}

export default function PortfolioCreate() {
  const { data, setData, post, processing, errors, reset } = useForm<FormData>({
    title: '',
    description: null,
    media: null,
  });

  useEffect(() => {
    console.log('Create portfolio form data:', data);
    console.log('Create portfolio form errors:', errors);
  }, [data, errors]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    post('/portfolio', {
      forceFormData: true,
      onSuccess: () => {
        reset();
        alert('Item do portfólio criado com sucesso!');
      },
      onError: () => {
        alert('Erro ao criar item do portfólio. Verifique os campos.');
      },
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setData('media', file);
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Criar Item do Portfólio" />
      <div className="flex h-full flex-1 flex-col gap-6 px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-3xl lg:max-w-5xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Criar Novo Item do Portfólio</h1>
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-4">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Título
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
                required
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Descrição
              </label>
              <textarea
                id="description"
                name="description"
                value={data.description || ''}
                onChange={(e) => setData('description', e.target.value || null)}
                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
                rows={4}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="media"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Imagem ou Vídeo
              </label>
              <input
                type="file"
                id="media"
                name="media"
                accept="image/jpeg,image/png,video/mp4"
                onChange={handleFileChange}
                className="mt-1 block w-full text-gray-900 dark:text-gray-100 text-sm sm:text-base"
              />
              {errors.media && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.media}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={processing}
                className="px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-50 text-sm sm:text-base"
              >
                {processing ? 'Salvando...' : 'Salvar'}
              </button>
              <Link
                href="/portfolio"
                className="px-3 py-1 sm:px-4 sm:py-2 bg-gray-300 text-gray-900 rounded hover:bg-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:hover:bg-gray-500 text-sm sm:text-base"
              >
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}