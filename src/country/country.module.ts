import { Module } from '@nestjs/common';
import { CountryService } from './country.service';
import { CountryController } from './country.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { City } from './entities/city.entity';
import { States } from './entities/state.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Country, City, States])],
  controllers: [CountryController],
  providers: [CountryService],
})
export class CountryModule {}
