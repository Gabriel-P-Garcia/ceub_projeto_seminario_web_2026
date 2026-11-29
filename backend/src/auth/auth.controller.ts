import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ApiCookieAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import type { Response } from "express";
import { AUTH_COOKIE, AUTH_TOKEN_MAX_AGE_MS } from "./auth.constants";
import type { AuthenticatedRequest } from "./authenticated-request";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@ApiTags("Autenticação")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  @Post("register")
  @ApiOperation({ summary: "Criar conta e iniciar sessão" })
  @ApiResponse({ status: 201, description: "Conta criada." })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  @ApiResponse({ status: 409, description: "E-mail já cadastrado." })
  async register(
    @Body() input: RegisterDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.register(input);
    this.setAuthCookie(response, result.token);
    return { success: true, user: result.user };
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Autenticar e iniciar sessão" })
  @ApiResponse({ status: 200, description: "Autenticação concluída." })
  @ApiResponse({ status: 401, description: "Credenciais inválidas." })
  async login(
    @Body() input: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.login(input);
    this.setAuthCookie(response, result.token);
    return { success: true, user: result.user };
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  @ApiCookieAuth("session")
  @ApiOperation({ summary: "Consultar usuário autenticado" })
  @ApiResponse({ status: 200, description: "Sessão atual." })
  @ApiResponse({ status: 401, description: "Sessão ausente ou expirada." })
  async me(@Req() request: AuthenticatedRequest) {
    return { authenticated: true, user: await this.authService.findUser(request.user.sub) };
  }

  @Delete("session")
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiCookieAuth("session")
  @ApiOperation({ summary: "Encerrar sessão" })
  async logout(
    @Req() request: AuthenticatedRequest,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.revokeSession(request.user.sessionId);
    response.clearCookie(AUTH_COOKIE, this.cookieOptions());
    return { success: true };
  }

  private setAuthCookie(response: Response, token: string) {
    response.cookie(AUTH_COOKIE, token, {
      ...this.cookieOptions(),
      maxAge: AUTH_TOKEN_MAX_AGE_MS,
    });
  }

  private cookieOptions() {
    return {
      httpOnly: true,
      secure: this.config.get("NODE_ENV") === "production",
      sameSite: "lax" as const,
      path: "/",
    };
  }
}
