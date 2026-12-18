import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import {
  updateProfileSchema,
  type UpdateProfileInput,
} from '@job-hunt-copilot/shared';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard, type JwtPayload } from '../auth/jwt-auth.guard';
import { ProfileService } from './profile.service';

@Controller('profile')
@UseGuards(JwtAuthGuard)
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  getProfile(@CurrentUser() user: JwtPayload) {
    return this.profileService.getProfile(user.sub);
  }

  @Patch()
  updateProfile(
    @CurrentUser() user: JwtPayload,
    @Body({ schema: updateProfileSchema }) body: UpdateProfileInput,
  ) {
    return this.profileService.updateProfile(user.sub, body);
  }
}
