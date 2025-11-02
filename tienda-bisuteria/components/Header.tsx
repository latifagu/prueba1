'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart-context';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-gold-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">Bella Bisutería</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-500 transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/catalogo" className="text-gray-700 hover:text-primary-500 transition-colors font-medium">
              Catálogo
            </Link>
            <Link href="/catalogo?category=Collares" className="text-gray-700 hover:text-primary-500 transition-colors font-medium">
              Collares
            </Link>
            <Link href="/catalogo?category=Aretes" className="text-gray-700 hover:text-primary-500 transition-colors font-medium">
              Aretes
            </Link>
            <Link href="/catalogo?category=Pulseras" className="text-gray-700 hover:text-primary-500 transition-colors font-medium">
              Pulseras
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              href="/carrito"
              className="relative flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-full hover:bg-primary-600 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <span className="font-medium">Carrito</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
