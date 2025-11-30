import { Module } from '@nestjs/common';
import { CoreLegalModule } from './core/core-legal.module';

@Module({
  imports: [CoreLegalModule],
})
export class LegalModule {}
