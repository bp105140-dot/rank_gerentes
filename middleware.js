
export const config = {
  matcher: '/:path*',
};

export default function middleware(request) {
  return new Response('BLOQUEIO DE TESTE ATIVO', {
    status: 403,
  });
}
