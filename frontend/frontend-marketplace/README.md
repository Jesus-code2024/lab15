# Frontend Marketplace

Aplicación web Next.js para gestionar productos y categorías con autenticación por roles.

## Requisitos

- Node.js 18 o superior
- npm o yarn

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crea un archivo `.env.local` en la raíz del proyecto:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Para producción, usa la URL de tu backend desplegado:
```
NEXT_PUBLIC_API_URL=https://tu-backend.onrender.com/api
```

## Ejecución

### Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Producción
```bash
npm run build
npm start
```

## Estructura del Proyecto

```
frontend-marketplace/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── middleware.ts
│   ├── types/
│   │   ├── auth.ts
│   │   └── product.ts
│   └── app/
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
└── README.md
```

## Páginas

### Públicas
- `/` - Lista de productos con filtro por categorías
- `/products/[id]` - Detalle de producto
- `/login` - Inicio de sesión
- `/register` - Registro de usuario

### Protegidas
- `/admin` - Panel de administración (requiere rol ADMIN)
  - Gestión de productos
  - Gestión de categorías

## Autenticación

La aplicación usa JWT para autenticación. El token se guarda en localStorage y cookies.

### Roles
- CUSTOMER: Puede ver productos y detalles
- ADMIN: Puede acceder al panel de administración

## Funcionalidades

### Usuario no autenticado
- Ver lista de productos
- Ver detalles de productos
- Filtrar productos por categoría
- Registrarse
- Iniciar sesión

### Usuario CUSTOMER
- Todas las funcionalidades de usuario no autenticado
- Ver su perfil en el navbar

### Usuario ADMIN
- Todas las funcionalidades de CUSTOMER
- Acceso a `/admin` para:
  - Crear, editar y eliminar productos
  - Crear, editar y eliminar categorías

## Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir aplicación para producción
- `npm start` - Iniciar servidor de producción
- `npm run lint` - Ejecutar linter

## Tecnologías

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Despliegue

Ver archivo `DEPLOYMENT.md` para instrucciones de despliegue en Vercel.

## Configuración

### Variables de Entorno

- `NEXT_PUBLIC_API_URL`: URL del backend API (requerido)

### Middleware

El middleware de Next.js protege automáticamente las rutas `/admin` redirigiendo a `/login` si el usuario no está autenticado.

## Notas

- El frontend se conecta al backend mediante la variable `NEXT_PUBLIC_API_URL`
- Las imágenes de productos se muestran si tienen `imageUrl` configurado
- El filtro por categorías funciona en tiempo real
- Los cambios en categorías se reflejan automáticamente en el selector de productos
