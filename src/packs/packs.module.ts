import { Module } from '@nestjs/common';
import { PacksService } from './packs.service';
import { PacksController } from './packs.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pack } from './entities/packs.entity';
import { PackPurchase } from './entities/packPurchase.entity';
import { AuthModule } from 'src/auth/auth.module';
import { CommonModule } from 'src/common/common.module';

@Module({
  controllers: [PacksController],
  providers: [PacksService],
  imports: [
    TypeOrmModule.forFeature([Pack, PackPurchase]),
    AuthModule,
    CommonModule,
  ],
})
export class PacksModule {}
