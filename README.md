# Jess Creaciones

Sitio web de sublimaje y estampados personalizados.
## Estructura del proyecto

```
src/
├── components/       # Componentes reutilizables
│   ├── ui/           # Componentes de interfaz (botones, cards, etc.)
│   ├── Navbar.tsx    # Barra de navegación
│   ├── Footer.tsx    # Pie de página
│   └── ProductCard.tsx # Tarjeta de producto
├── lib/
│   ├── store.ts          # Datos y tipos
│   ├── cart-context.tsx  # Estado del carrito
│   └── admin-context.tsx # Estado del panel admin
├── pages/
│   ├── home.tsx      # Página de inicio
│   ├── catalogo.tsx  # Catálogo de productos
│   ├── producto.tsx  # Detalle de producto
│   ├── carrito.tsx   # Carrito de compras
│   ├── contacto.tsx  # Contacto
│   └── admin/        # Panel administrativo
├── App.tsx           # Rutas principales
├── main.tsx          # Punto de entrada
└── index.css         # Estilos globales
`
