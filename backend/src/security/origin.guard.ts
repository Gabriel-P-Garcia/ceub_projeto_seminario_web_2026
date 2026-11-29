import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import type { Request } from "express";

@Injectable()
export class OriginGuard implements CanActivate {
  constructor(private readonly allowedOrigins: readonly string[]) {}

  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();
    const origin = request.get("origin");

    if (origin && !this.allowedOrigins.includes(origin)) {
      throw new ForbiddenException("Origem não permitida.");
    }

    return true;
  }
}
