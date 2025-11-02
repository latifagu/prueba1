# 🛍️ Bella Bisutería - Tienda de Accesorios de Moda

Una elegante tienda en línea de accesorios de moda y bisutería construida con Next.js, TypeScript y Tailwind CSS.

## ✨ Características

- 🎨 **Diseño Moderno y Atractivo**: Interfaz elegante con gradientes y animaciones suaves
- 📱 **Totalmente Responsive**: Optimizado para todos los dispositivos
- 🛒 **Carrito de Compras Funcional**: Sistema completo de carrito con persistencia en localStorage
- 🔍 **Filtrado por Categorías**: Navega fácilmente por diferentes tipos de accesorios
- 💎 **Catálogo Completo**: 12 productos de ejemplo en múltiples categorías
- ⚡ **Rendimiento Optimizado**: Generación estática de páginas con Next.js 15

## 🚀 Tecnologías Utilizadas

- **Next.js 15** - Framework de React con App Router
- **TypeScript** - Tipado estático para mayor seguridad
- **Tailwind CSS** - Estilos utilitarios para diseño rápido
- **React Context API** - Gestión de estado del carrito
- **Google Fonts** - Tipografía elegante (Playfair Display + Poppins)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🗂️ Estructura del Proyecto

```
tienda-bisuteria/
├── app/
│   ├── catalogo/          # Página de catálogo con filtros
│   ├── carrito/           # Página del carrito de compras
│   ├── producto/[id]/     # Páginas dinámicas de productos
│   ├── layout.tsx         # Layout principal con providers
│   ├── page.tsx           # Página de inicio
│   └── globals.css        # Estilos globales
├── components/
│   ├── Header.tsx         # Navegación y carrito
│   ├── Footer.tsx         # Pie de página
│   ├── Hero.tsx           # Sección hero de la página principal
│   └── ProductCard.tsx    # Tarjeta de producto reutilizable
├── lib/
│   ├── cart-context.tsx   # Context API para el carrito
│   └── products.ts        # Datos de productos y utilidades
└── types/
    └── index.ts           # Definiciones de tipos TypeScript
```

## 🎯 Funcionalidades Principales

### Página de Inicio
- Hero section atractivo con llamadas a la acción
- Productos destacados
- Acceso rápido a categorías
- Sección de beneficios

### Catálogo
- Filtrado por categorías (Collares, Aretes, Pulseras, Anillos, Sets, Tobilleras)
- Vista de cuadrícula responsive
- Contador de productos

### Página de Producto
- Detalles completos del producto
- Selector de cantidad
- Productos relacionados
- Botón de agregar al carrito con feedback visual

### Carrito de Compras
- Lista de productos agregados
- Actualización de cantidades
- Eliminación de productos
- Cálculo de totales
- Envío gratis en compras mayores a $50
- Persistencia en localStorage

## 🎨 Paleta de Colores

- **Primary**: Tonos rosados (#e5486d - #7d1b42)
- **Gold**: Tonos dorados (#f1a50f - #763911)
- **Gradientes**: Combinaciones elegantes para fondos y elementos

## 📱 Responsive Design

El sitio está completamente optimizado para:
- 📱 Móviles (< 640px)
- 📱 Tablets (640px - 1024px)
- 💻 Desktop (> 1024px)

## 🔧 Comandos Disponibles

```bash
npm run dev      # Servidor de desarrollo en http://localhost:3000
npm run build    # Compilar para producción
npm start        # Servidor de producción
npm run lint     # Ejecutar ESLint
```

## 🌟 Próximas Mejoras

- [ ] Integración con pasarela de pago
- [ ] Sistema de autenticación de usuarios
- [ ] Wishlist / Lista de deseos
- [ ] Búsqueda de productos
- [ ] Reseñas y calificaciones
- [ ] Panel de administración
- [ ] Integración con API backend

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

Desarrollado con ❤️ para amantes de la moda y la bisutería
