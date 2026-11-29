import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { AUTH_COOKIE } from "./auth.constants";
import type { AuthenticatedRequest } from "./authenticated-request";
import { PrismaService } from "../prisma/prisma.service";

interface SessionToken {
  sub: string;
  jti: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.[AUTH_COOKIE] as string | undefined;
    if (!token) throw new UnauthorizedException("Autenticação necessária.");

    try {
      const payload = await this.jwtService.verifyAsync<SessionToken>(token);
      if (
        typeof payload.sub !== "string" ||
        payload.sub.length === 0 ||
        typeof payload.jti !== "string" ||
        payload.jti.length === 0
      ) {
        throw new UnauthorizedException("Token inválido.");
      }
      const session = await this.prisma.session.findUnique({ where: { id: payload.jti } });
      if (
        !session ||
        session.userId !== payload.sub ||
        session.expiresAt <= new Date()
      ) {
        throw new UnauthorizedException("Sessão inválida ou expirada.");
      }
      request.user = { sub: payload.sub, sessionId: payload.jti };
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException("Token inválido ou expirado.");
    }
  }
}
