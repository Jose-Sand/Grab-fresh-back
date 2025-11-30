import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { PacksService } from './packs.service';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
import { Auth } from 'src/auth/decorators';
import { CompletePaginationDto } from 'src/common/dto/pagination.dto';
import { ValidRoles } from 'src/common/constant/validRoles';

@Controller('packs')
export class PacksController {
  constructor(private readonly packsService: PacksService) {}

  @Post()
  @Auth(ValidRoles.admin, ValidRoles.restaurant)
  create(@Body() createPackDto: CreatePackDto) {
    return this.packsService.create(createPackDto);
  }

  @Get()
  findAll() {
    return this.packsService.findAll();
  }

  @Get('findTable/:restaurantId')
  @Auth()
  findToTable(
    @Query() queryParams: CompletePaginationDto,
    @Param('restaurantId') restaurantId: number,
  ) {
    return this.packsService.findToTable(restaurantId, queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.packsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePackDto: UpdatePackDto) {
    return this.packsService.update(+id, updatePackDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.packsService.remove(+id);
  }
}
