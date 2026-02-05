import { withAuth } from 'next-auth/middleware';

export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      if (!token) return false;
      const path = req.nextUrl.pathname;
      if (path.startsWith('/financeiro') && token.role !== 'financeiro' && token.role !== 'admin') {
        return false;
      }
      return true;
    }
  }
});

export const config = {
  matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico|login).*)']
};
