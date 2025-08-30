import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/lib/logo.jpg"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre Nós" },
    { href: "#servicos", label: "Serviços" },
    { href: "#como-trabalhamos", label: "Como Trabalhamos" },
    { href: "#clientes", label: "Clientes e Parceiros" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header className="fixed top-0 w-full bg-white backdrop-blur-sm z-50 shadow-subtle">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
           <div className="flex items-center space-x-3">
            <img
              src={Logo}
              alt="IYFJ-Import & Export"
              className="h-12 w-auto"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent">IYFJ-Import & Export</h1>
              <p className="text-sm text-corporate-gray font-medium">Conectando Moçambique ao Mundo</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-corporate-gray hover:text-corporate-blue transition-colors duration-200 font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="tel:+258879666340">
              <Button variant="default" className="bg-gradient-accent hover:shadow-gold transition-all duration-300">
              Falar Connosco
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-corporate-navy" />
            ) : (
              <Menu className="h-6 w-6 text-corporate-navy" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-corporate-gray hover:text-corporate-blue transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href="tel:+258879666340">
                <Button variant="default" className="bg-gradient-accent hover:shadow-gold mt-4 w-fit">
                Falar Connosco
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;