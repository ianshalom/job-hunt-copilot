import { Injectable } from '@nestjs/common';
import type { UpdateProfileInput } from '@job-hunt-copilot/shared';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  // upsert: update-or-create. returns profile in any case which is why we use it for get and create profile.
  getProfile(userId: string) {
    return this.prisma.profile.upsert({
      where: { userId },
      update: {},
      create: { userId },
    });
  }

  updateProfile(userId: string, input: UpdateProfileInput) {
    return this.prisma.profile.upsert({
      where: { userId },
      update: input,
      create: { userId, ...input },
    });
  }
}
