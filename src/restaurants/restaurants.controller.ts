import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  Res,
  Query,
} from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Auth } from 'src/auth/decorators';
import { ValidRoles } from 'src/common/constant/validRoles';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { CommonService } from 'src/common/common.service';
import { join } from 'path';
import { Response } from 'express';
import { CompletePaginationDto } from 'src/common/dto/pagination.dto';
import { RestaurantHeadquarterUpdateDTO } from './dto/restaurant-headquarte.dto';

@Controller('restaurants')
export class RestaurantsController {
  constructor(
    private readonly restaurantsService: RestaurantsService,
    private readonly commonService: CommonService,
  ) {}

  @Post()
  create(@Body() createRestaurantDto: CreateRestaurantDto) {
    return this.restaurantsService.create(createRestaurantDto);
  }

  @Get()
  findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  @Auth(ValidRoles.admin, ValidRoles.restaurant)
  findOne(@Param('id') id: string) {
    return this.restaurantsService.findOne(+id);
  }

  @Get('findAll/foodTypes')
  findAllFoodTypes() {
    return this.restaurantsService.findAllFoodType();
  }

  @Get('findTable/:restaurantId')
  @Auth()
  findToTable(
    @Query() queryParams: CompletePaginationDto,
    @Param('restaurantId') restaurantId: number,
  ) {
    return this.restaurantsService.findToTable(restaurantId, queryParams);
  }

  @Patch(':id')
  @Auth(ValidRoles.admin, ValidRoles.restaurant)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'urlProfile', maxCount: 1 },
      { name: 'urlBanner', maxCount: 1 },
    ]),
  )
  update(
    @Param('id') id: string,
    @Body() updateRestaurantDto: UpdateRestaurantDto,
    @UploadedFiles()
    file: { urlProfile: Express.Multer.File; urlBanner: Express.Multer.File },
  ) {
    return this.restaurantsService.update(
      +id,
      updateRestaurantDto,
      file.urlProfile ? file.urlProfile[0] : null,
      file.urlBanner ? file.urlBanner[0] : null,
    );
  }

  @Patch('headquarters/:id')
  @Auth(ValidRoles.admin, ValidRoles.restaurant)
  updateHeadquarter(
    @Param('id') id: string,
    @Body() updateRestaurantDto: RestaurantHeadquarterUpdateDTO,
  ) {
    return this.restaurantsService.updateHeadquarter(+id, updateRestaurantDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.restaurantsService.remove(+id);
  }

  @Get('file/:fileName')
  getProfilePicture(@Param('fileName') fileName: string, @Res() res: Response) {
    const file = this.commonService.getFile(
      fileName,
      join(__dirname, '../../../uploads/restaurants', fileName),
    );
    res.sendFile(file);
  }
}
