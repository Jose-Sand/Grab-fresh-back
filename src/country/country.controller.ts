import { Controller, Get, Param } from '@nestjs/common';
import { CountryService } from './country.service';

@Controller('country')
export class CountryController {
  constructor(private readonly countryService: CountryService) {}

  @Get()
  findAllCountries() {
    return this.countryService.findAllCountries();
  }

  @Get('states/:countryId')
  findStatesByCountryId(@Param('countryId') countryId: string) {
    return this.countryService.findStatesByCountryId(+countryId);
  }

  @Get('cities/:stateId')
  findCitiesByStateId(@Param('stateId') stateId: string) {
    return this.countryService.findCitiesByStateId(+stateId);
  }
}
