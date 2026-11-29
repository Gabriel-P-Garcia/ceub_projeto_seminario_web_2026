import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { AUTH_TOKEN_MAX_AGE_MS } from "./auth.constants";
import type { LoginDto } from "./dto/login.dto";
import type { RegisterDto } from "./dto/register.dto";

interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(input: RegisterDto) {
    const email = input.email.trim().toLowerCase();
    const existingUser = await this.prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new ConflictException("Este e-mail já está cadastrado.");

    const salt = randomBytes(16).toString("hex");
    const passwordHash = `${salt}:${(await this.deriveKey(input.password, salt)).toString("hex")}`;

    try {
      const user = await this.prisma.user.create({
        data: { name: input.name.trim(), email, passwordHash },
        select: { id: true, name: true, email: true, role: true },
      });
      return this.createSession(user);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictException("Este e-mail já está cadastrado.");
      }
      throw error;
    }
  }

  async login(input: LoginDto) {
    const email = input.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !(await this.verifyPassword(input.password, user.passwordHash))) {
      throw new UnauthorizedException("E-mail ou senha inválidos.");
    }

    return this.createSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  }

  async findUser(userId: string): Promise<PublicUser> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true },
    });
    if (!user) throw new UnauthorizedException("Sessão inválida.");
    return user;
  }

  async revokeSession(sessionId: string) {
    await this.prisma.session.deleteMany({ where: { id: sessionId } });
  }

  private async createSession(user: PublicUser) {
    const sessionId = randomBytes(32).toString("hex");
    await this.prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        expiresAt: new Date(Date.now() + AUTH_TOKEN_MAX_AGE_MS),
      },
    });
    const token = await this.jwtService.signAsync({}, { subject: user.id, jwtid: sessionId });
    return { token, user };
  }

  private async verifyPassword(password: string, storedHash: string) {
    const [salt, expectedHash] = storedHash.split(":");
    if (!salt || !expectedHash || !/^[a-f0-9]{128}$/i.test(expectedHash)) return false;

    const actual = await this.deriveKey(password, salt);
    const expected = Buffer.from(expectedHash, "hex");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }

  private deriveKey(password: string, salt: string) {
    return new Promise<Buffer>((resolve, reject) => {
      scrypt(password, salt, 64, (error, key) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(key);
      });
    });
  }
}
