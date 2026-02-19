import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReportsModule } from './reports/reports.module';
import { UsersModule } from './users/users.module';
import { TrackingModule } from './tracking/tracking.module';

@Module({
  imports: [ReportsModule, UsersModule, TrackingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
