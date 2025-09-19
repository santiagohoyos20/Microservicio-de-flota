import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FlotaModule } from './infrastructure/modules/flota.module';

@Module({
  imports: [FlotaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
