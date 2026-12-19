import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateApplicationInput,
  UpdateApplicationInput,
} from '@job-hunt-copilot/shared';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(userId: string, input: CreateApplicationInput) {
    return this.prisma.application.create({
      data: { ...input, userId },
    });
  }

  async getOne(userId: string, id: string) {
    const application = await this.prisma.application.findUnique({
      where: { id, userId },
    });
    if (!application) {
      throw new NotFoundException('Application not found');
    }
    return application;
  }

  async update(userId: string, id: string, input: UpdateApplicationInput) {
    try {
      return await this.prisma.application.update({
        where: { id, userId },
        data: input,
      });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException('Application not found');
      }
      throw err;
    }
  }

  async remove(userId: string, id: string) {
    const { count } = await this.prisma.application.deleteMany({
      where: { id, userId },
    });
    if (count === 0) {
      throw new NotFoundException('Application not found');
    }
  }
}
