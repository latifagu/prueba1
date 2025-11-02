'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProductById, products } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import ProductCard from '@/components/ProductCard';
import { useState } from 'react';

export default function ProductoPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = getProductById(params.id as string);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Producto no encontrado</h1>
        <Link href="/catalogo" className="text-primary-500 hover:underline">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/catalogo" className="text-primary-500 hover:underline mb-6 inline-block">
        ← Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <div
            className="w-full h-96 lg:h-[500px] rounded-2xl shadow-xl"
            style={{ background: product.image }}
          />
        </div>

        <div>
          <div className="inline-block bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
            {product.category}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-primary-600 mb-6">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="bg-gray-50 p-6 rounded-xl mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Características:</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <span className="text-gold-500 mr-2">✓</span>
                Materiales de alta calidad
              </li>
              <li className="flex items-center">
                <span className="text-gold-500 mr-2">✓</span>
                Diseño único y elegante
              </li>
              <li className="flex items-center">
                <span className="text-gold-500 mr-2">✓</span>
                Hipoalergénico
              </li>
              <li className="flex items-center">
                <span className="text-gold-500 mr-2">✓</span>
                Garantía de satisfacción
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <label className="font-medium text-gray-700">Cantidad:</label>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="px-6 py-2 font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl"
            >
              {added ? '✓ Agregado al Carrito' : 'Agregar al Carrito'}
            </button>
            <Link
              href="/carrito"
              className="bg-gold-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gold-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Ir al Carrito
            </Link>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Productos Relacionados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
