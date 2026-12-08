
// export const config = {
//   matcher: '/:path*',
// };

// export default function middleware(request) {
//   const auth = request.headers.get('authorization');

//   if (auth && auth.startsWith('Basic ')) {
//     try {
//       const decoded = atob(auth.slice(6));
//       const separator = decoded.indexOf(':');

//       if (separator !== -1) {
//         const user = decoded.slice(0, separator);
//         const password = decoded.slice(separator + 1);

//         if (user === 'admin' && password === 'Levy084611#') {
//           return new Response(null, {
//             headers: {
//               'x-middleware-next': '1',
//             },
//           });
//         }
//       }
//     } catch (error) {
//       // Credenciais inválidas
//     }
//   }

//   return new Response('Acesso Negado. Credenciais inválidas.', {
//     status: 401,
//     headers: {
//       'WWW-Authenticate': 'Basic realm="Área Restrita do Projeto"',
//       'Cache-Control': 'no-store',
//     },
//   });
// }
