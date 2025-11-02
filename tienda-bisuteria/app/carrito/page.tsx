'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart-context';

export default function CarritoPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-6">🛍️</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Tu carrito está vacío
          </h1>
          <p className="text-gray-600 mb-8">
            ¡Descubre nuestros hermosos accesorios y comienza a comprar!
          </p>
          <Link
            href="/catalogo"
            className="inline-block bg-primary-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Ir al Catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Carrito de Compras
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 p-6 border-b border-gray-200 last:border-b-0"
              >
                <div
                  className="w-full sm:w-32 h-32 rounded-lg flex-shrink-0"
                  style={{ background: item.image }}
                />
                
                <div className="flex-1">
                  <Link
                    href={`/producto/${item.id}`}
                    className="text-xl font-semibold text-gray-900 hover:text-primary-500 transition-colors"
                  >
                    {item.name}
                  </Link>
                  <p className="text-gray-600 text-sm mt-1">{item.category}</p>
                  <p className="text-primary-600 font-bold text-lg mt-2">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 transition-colors font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={clearCart}
            className="mt-4 text-gray-600 hover:text-red-500 transition-colors font-medium"
          >
            Vaciar carrito
          </button>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Resumen del Pedido
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Envío</span>
                <span className="text-green-600 font-medium">
                  {totalPrice >= 50 ? 'GRATIS' : '$5.00'}
                </span>
              </div>
              {totalPrice < 50 && (
                <p className="text-sm text-gray-600">
                  Agrega ${(50 - totalPrice).toFixed(2)} más para envío gratis
                </p>
              )}
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>${(totalPrice + (totalPrice >= 50 ? 0 : 5)).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-primary-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl mb-3">
              Proceder al Pago
            </button>

            <Link
              href="/catalogo"
              className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Continuar Comprando
            </Link>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Métodos de Pago</h3>
              <div className="flex gap-2">
                <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">VISA</div>
                <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">Mastercard</div>
                <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">PayPal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
