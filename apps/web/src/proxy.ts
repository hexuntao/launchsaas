import { NextRequest, NextResponse } from "next/server";
import { createNEMO } from "@rescale/nemo";
import { securityHeadersMiddleware, securityHeadersOptions } from "@repo/security/security-headers";
import type { MiddlewareConfig } from "@rescale/nemo";
import { getSessionCookie } from "better-auth/cookies";
const securityHeaders = securityHeadersMiddleware(securityHeadersOptions);

function redirectToLogin(request: NextRequest, loginPath: string) {
  const sessionCookie = getSessionCookie(request, { cookiePrefix: "launchsaas" });
  if (!sessionCookie) {
    const callbackUrl = encodeURIComponent(request.nextUrl.pathname);
    return NextResponse.redirect(new URL(`${loginPath}?next=${callbackUrl}`, request.url));
  }

  return NextResponse.next();
}

const middlewares = {
  "/:path*": [
    // Security headers
    async () => {
      const securityResponse = await securityHeaders();
      const response = NextResponse.next();

      securityResponse.headers.forEach((value, key) => {
        response.headers.set(key, value);
      });

      return response;
    },
  ],
  "/admin/:path*": [
    async (request: NextRequest) => {
      // UX redirect only. This cookie check is not an admin permission boundary;
      // server components, route handlers, and RPC adminProcedure must validate real access.
      return redirectToLogin(request, "/auth/login");
    },
  ],
  "/zh/admin/:path*": [
    async (request: NextRequest) => {
      // UX redirect only. This cookie check is not an admin permission boundary;
      // server components, route handlers, and RPC adminProcedure must validate real access.
      return redirectToLogin(request, "/zh/auth/login");
    },
  ],
  "/dashboard/:path*": [
    async (request: NextRequest) => {
      // UX redirect only. Server components still enforce the session before rendering.
      return redirectToLogin(request, "/auth/login");
    },
  ],
  "/zh/dashboard/:path*": [
    async (request: NextRequest) => {
      // UX redirect only. Server components still enforce the session before rendering.
      return redirectToLogin(request, "/zh/auth/login");
    },
  ],
} satisfies MiddlewareConfig;

export const proxy = createNEMO(middlewares);

export const config = {
  matcher: ["/((?!_next/|_static|[\\w-]+\\.\\w+).*)"],
};
