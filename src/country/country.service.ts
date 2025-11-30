import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { Repository } from 'typeorm';
import { States } from './entities/state.entity';
import { City } from './entities/city.entity';

@Injectable()
export class CountryService {
  constructor(
    @InjectRepository(Country)
    private countryRepository: Repository<Country>,

    @InjectRepository(States)
    private stateRepository: Repository<States>,

    @InjectRepository(City)
    private cityRepository: Repository<City>,
  ) {}

  findAllCountries() {
    return this.countryRepository.find();
  }

  findStatesByCountryId(countryId: number) {
    return this.stateRepository.find({ where: { country: { id: countryId } } });
  }

  findCitiesByStateId(stateId: number) {
    return this.cityRepository.find({ where: { state: { id: stateId } } });
  }
}
