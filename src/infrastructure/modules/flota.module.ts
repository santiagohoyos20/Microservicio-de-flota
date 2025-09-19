import { Module } from '@nestjs/common';
import { FlotaController } from '../controllers/flota.controller';
import { FlotaService } from '../../flota/flota.service';

@Module({
  controllers: [FlotaController],
  providers: [FlotaService]
})
export class FlotaModule {}
