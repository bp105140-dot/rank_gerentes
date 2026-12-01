
import { NextResponse } from 'next/server';

export const config = {
  matcher: '/:path*',
};

export function middleware(request) {
  const authorizationHeader = request.headers.get('authorization');

  if (authorizationHeader?.startsWith('Basic ')) {
    try {
      const basicAuth = authorizationHeader.split(' ')[1];
      const decoded = atob(basicAuth);
      const separator = decoded.indexOf(':');

      const user = decoded.slice(0, separator);
      const password = decoded.slice(separator + 1);

      if (
        separator !== -1 &&
        user === 'admin' &&
        password === process.env.BASIC_AUTH_PASSWORD
      ) {
        return NextResponse.next();
      }
    } catch {
      // Credenciais inválidas.
    }
  }

  return new Response('Acesso Negado. Credenciais inválidas.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Área Restrita do Projeto"',
    },
  });
}
