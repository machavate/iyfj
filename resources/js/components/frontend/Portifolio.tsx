// components/frontend/Portfolio.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface PortfolioItem {
    id: number;
    title: string;
    description: string;
    image_url: string | null;
}

interface PortfolioProps {
    portfolio: PortfolioItem[];
}

const Portfolio = ({ portfolio }: PortfolioProps) => {
    return (
        <section
            id="portfolio"
            className="py-16 sm:py-24 bg-[#FDFDFC] dark:bg-[#ffffff] overflow-hidden"
        >
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 animate-slide-up" style={{ animationDelay: "0.5s" }}>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1b1b18] dark:text-[#0a0a0a] mb-4">
                        Nosso Portfólio
                    </h2>
                    <p className="text-lg md:text-xl text-[#1b1b18]/80 dark:text-[#0a0a0a]/80 max-w-3xl mx-auto">
                        Conheça alguns dos nossos projetos de sucesso que conectam empresas e mercados globais.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolio.length > 0 ? (
                        portfolio.map((item, index) => (
                            <div
                                key={item.id}
                                className="group relative bg-white dark:bg-[#1b1b18] rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 animate-fade-in"
                                style={{ animationDelay: `${0.7 + index * 0.2}s` }}
                            >
                                {/* Image */}
                                <div className="relative w-full h-64">
                                    {item.image_url ? (
                                        <img
                                            src={item.image_url}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                            <span className="text-gray-500 dark:text-gray-400">Sem Imagem</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#1b1b18]/80 dark:text-[#EDEDEC]/80 mb-4">
                                        {item.description || 'Sem descrição disponível.'}
                                    </p>
                                    <Button
                                        variant="link"
                                        className="text-accent hover:text-accent/80 p-0"
                                    >
                                        Ver Detalhes
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-[#1b1b18]/80 dark:text-[#EDEDEC]/80 col-span-full">
                            Nenhum projeto disponível no momento.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;