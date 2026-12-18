import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from '@job-hunt-copilot/shared';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ExperienceService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.experience.findMany({
      where: { profileId: userId },
      orderBy: { startDate: 'desc' },
    });
  }

  create(userId: string, input: CreateExperienceInput) {
    return this.prisma.experience.create({
      data: {
        ...input,
        profile: {
          connectOrCreate: { where: { userId }, create: { userId } },
        },
      },
    });
  }

  async update(userId: string, id: string, input: UpdateExperienceInput) {
    try {
      return await this.prisma.experience.update({
        where: { id, profileId: userId },
        data: input,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Experience not found');
      }
      throw error;
    }
  }

  async remove(userId: string, id: string) {
    const { count } = await this.prisma.experience.deleteMany({
      where: { id, profileId: userId },
    });

    if (count === 0) {
      throw new NotFoundException('Experience not found');
    }
  }
}
