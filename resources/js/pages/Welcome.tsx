import { useState, useEffect } from "react";
import About from '@/components/frontend/About';
import Clients from '@/components/frontend/Clients';
import FloatingAssistants from '@/components/frontend/floating-assistants';
import Footer from '@/components/frontend/Footer';
import Header from '@/components/frontend/Header';
import Hero from '@/components/frontend/Hero';
import HowWeWork from '@/components/frontend/HowWeWork';
import Services from '@/components/frontend/Services';
import Contact from '@/components/frontend/Contact';
import Portfolio from '@/components/frontend/Portifolio'; 
import Promotions from '@/components/frontend/Promotions'; 
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth, portfolio, promotions } = usePage<SharedData & { portfolio: any[], promotions: any[] }>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen font-corporate bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <Header />
                <Hero />
                <About />
                <Services />
                <HowWeWork />
                <Portfolio portfolio={portfolio} /> {/* Pass portfolio data */}
                <Promotions promotions={promotions} /> {/* Pass promotions data */}
                <Clients />
                <Contact />
                <Footer />
                <FloatingAssistants />
            </div>
        </>
    );
}