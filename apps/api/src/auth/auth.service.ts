import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { LoginInput, RegisterInput } from '@job-hunt-copilot/shared';
import * as bcrypt from 'bcrypt';
import { Env } from '../config/env';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const SALT_ROUNDS = 12;
const REFRESH_TOKEN_DAYS = 7;
export const REFRESH_TOKEN_TTL_MS = REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000;

interface RefreshPayload {
  sub: string;
  jti: string;
}
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  async register(input: RegisterInput) {
    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

    try {
      return await this.prisma.user.create({
        data: {
          name: input.name,
          email: input.email,
          passwordHash,
        },
        select: { id: true, name: true, email: true, createdAt: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'An account with this email already exists',
        );
      }
      throw error;
    }
  }

  async login(input: LoginInput) {
    const user = await this.prisma.user.findUnique({
      where: { email: input.email },
    });

    const passwordMatches =
      user?.passwordHash != null &&
      (await bcrypt.compare(input.password, user.passwordHash));

    if (!user || !passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const tokens = await this.issueTokens(user.id);

    return {
      ...tokens,
      user: { id: user.id, name: user.name, email: user.email },
    };
  }

  async refresh(refreshToken: string | undefined) {
    const payload = await this.verifyRefreshToken(refreshToken);

    if (!payload)
      throw new UnauthorizedException('Invalid or expired refresh token');

    const { count } = await this.prisma.refreshToken.deleteMany({
      where: { id: payload.jti },
    });
    if (count === 0)
      throw new UnauthorizedException('Invalid or expired refresh token');

    return this.issueTokens(payload.sub);
  }

  async logout(refreshToken: string | undefined) {
    const payload = await this.verifyRefreshToken(refreshToken);
    if (payload) {
      await this.prisma.refreshToken.deleteMany({ where: { id: payload.jti } });
    }
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }
    return user;
  }

  private async issueTokens(userId: string) {
    const session = await this.prisma.refreshToken.create({
      data: {
        userId,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
      },
    });
    const accessToken = await this.jwt.signAsync({ sub: userId });
    const refreshToken = await this.jwt.signAsync(
      {
        sub: userId,
        jti: session.id,
      },
      {
        secret: this.config.get('JWT_REFRESH_SECRET', { infer: true }),
        expiresIn: `${REFRESH_TOKEN_DAYS}d`,
      },
    );
    return { accessToken, refreshToken };
  }

  private async verifyRefreshToken(token: string | undefined) {
    if (!token) return null;

    try {
      return await this.jwt.verifyAsync<RefreshPayload>(token, {
        secret: this.config.get('JWT_REFRESH_SECRET', {
          infer: true,
        }),
      });
    } catch {
      return null;
    }
  }
}
