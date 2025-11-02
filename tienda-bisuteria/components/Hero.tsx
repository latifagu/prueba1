import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary-50 via-gold-50 to-primary-50 py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold-300 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Descubre tu Estilo Único
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Accesorios de moda y bisutería elegante para cada ocasión. 
            Encuentra piezas únicas que reflejen tu personalidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/catalogo"
              className="bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Ver Catálogo
            </Link>
            <Link
              href="/catalogo?featured=true"
              className="bg-white text-primary-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl border-2 border-primary-500"
            >
              Productos Destacados
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { name: 'Collares', emoji: '📿' },
            { name: 'Aretes', emoji: '💎' },
            { name: 'Pulseras', emoji: '✨' },
            { name: 'Anillos', emoji: '💍' },
          ].map((category) => (
            <Link
              key={category.name}
              href={`/catalogo?category=${category.name}`}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 text-center"
            >
              <div className="text-4xl mb-2">{category.emoji}</div>
              <h3 className="font-semibold text-gray-800">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
