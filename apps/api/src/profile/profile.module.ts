import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { ExperienceController } from './experience.controller';
import { ExperienceService } from './experience.service';

@Module({
  imports: [AuthModule],
  controllers: [ProfileController, ExperienceController],
  providers: [ProfileService, ExperienceService],
})
export class ProfileModule {}
