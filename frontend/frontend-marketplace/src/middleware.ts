
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtDecode } from 'jwt-decode';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const path = request.nextUrl.pathname;

  // Rutas públicas que no requieren autenticación
  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes.includes(path);

  // Rutas que requieren autenticación y rol ADMIN
  const adminRoutes = ['/admin'];
  const isAdminRoute = adminRoutes.some(route => path.startsWith(route));

  // Matriz de acceso por rol
  const accessMatrix: Record<string, RegExp[]> = {
    CUSTOMER: [
      /^\/$/, // raíz
      /^\/products\/\d+$/ // productos por id
    ],
    ADMIN: [
      /^\/$/,
      /^\/products\/\d+$/,
      /^\/admin$/
    ]
  };

  // Si es una ruta pública, permitir acceso
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Si no hay token, redirigir a login
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', path);
    return NextResponse.redirect(loginUrl);
  }

  // Extraer rol del token
  let userRole = null;
  try {
    const decoded: any = jwtDecode(token);
    userRole = decoded.role?.nombre || decoded.role || null;
  } catch (e) {
    // Token inválido, redirigir a login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', path);
    return NextResponse.redirect(loginUrl);
  }

  // Validar acceso por matriz
  const allowedPaths = accessMatrix[userRole];
  if (allowedPaths) {
    const isAllowed = allowedPaths.some((regex) => regex.test(path));
    if (!isAllowed) {
      // Redirigir a la página principal si no tiene acceso
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

