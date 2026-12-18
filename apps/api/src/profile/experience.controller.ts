import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  createExperienceSchema,
  updateExperienceSchema,
  type CreateExperienceInput,
  type UpdateExperienceInput,
} from '@job-hunt-copilot/shared';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard, type JwtPayload } from '../auth/jwt-auth.guard';
import { ExperienceService } from './experience.service';

@Controller('profile/experience')
@UseGuards(JwtAuthGuard)
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.experienceService.list(user.sub);
  }

  @Post()
  create(
    @CurrentUser() user: JwtPayload,
    @Body({ schema: createExperienceSchema }) body: CreateExperienceInput,
  ) {
    return this.experienceService.create(user.sub, body);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body({ schema: updateExperienceSchema }) body: UpdateExperienceInput,
  ) {
    return this.experienceService.update(user.sub, id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.experienceService.remove(user.sub, id);
  }
}
