import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { InjectRepository } from '@nestjs/typeorm';
import { Restaurant } from './entities/restaurant.entity';
import { Repository } from 'typeorm';
import { FoodType } from './entities/foodType.entity';
import { CommonService } from 'src/common/common.service';
import { RestaurantHeadquarter } from './entities/restaurantHeadquart.entity';
import { CompletePaginationDto } from 'src/common/dto/pagination.dto';
import { TableResponse } from 'src/common/types/table.types';
import { RestaurantHeadquarterUpdateDTO } from './dto/restaurant-headquarte.dto';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantRepository: Repository<Restaurant>,
    @InjectRepository(RestaurantHeadquarter)
    private restaurantHeadquarterRepository: Repository<RestaurantHeadquarter>,
    @InjectRepository(FoodType)
    private foodTypeRepository: Repository<FoodType>,
    private readonly commonService: CommonService,
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly logger: Logger,
  ) {}

  create(createRestaurantDto: CreateRestaurantDto) {
    this.logger.info({
      message: 'Restaurant created',
      restaurant: createRestaurantDto,
    });
    return 'This action adds a new restaurant';
  }

  findAll() {
    return `This action returns all restaurants`;
  }

  async findOne(id: number) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id },
      relations: ['restaurantHeadquarters'],
      select: ['restaurantHeadquarters'],
    });
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    this.logger.debug(
      JSON.stringify({
        message: 'Restaurant found',
        restaurant,
      }),
    );
    return {
      data: restaurant,
    };
  }

  async findToTable(
    restaurantId: number,
    queryParams: CompletePaginationDto,
  ): Promise<TableResponse> {
    const {
      pageSize = 10,
      currentPage = 1,
      orderBy = 'id',
      orderDirection = '+',
    } = queryParams;
    const user = await this.restaurantHeadquarterRepository.findAndCount({
      withDeleted: false,
      where: [
        {
          restaurant: {
            id: restaurantId,
          },
        },
      ],
      order: {
        [orderBy]: orderDirection === '+' ? 'ASC' : 'DESC',
      },
      take: pageSize,
      skip: (currentPage - 1) * pageSize,
    });
    const aux: TableResponse = {} as TableResponse;
    aux.data = user[0];
    aux.currentPage = currentPage;
    aux.totalItem = user[1];
    aux.sizePerPage = pageSize;
    return aux;
  }

  async findHeadquartersByRestaurants(restaurantId: number) {
    const restaurant = await this.restaurantHeadquarterRepository.find({
      where: { restaurant: { id: restaurantId } },
      relations: ['city'],
      select: {
        id: true,
        address: true,
        phone: true,
        balance: true,
        managerName: true,
        city: {
          name: true,
        },
      },
      loadEagerRelations: false,
    });
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    this.logger.debug(
      JSON.stringify({
        message: 'Restaurant found',
        restaurant,
      }),
    );
    return {
      data: restaurant,
    };
  }

  async findAllFoodType() {
    const foodTypes = await this.foodTypeRepository.find();
    return foodTypes;
  }

  async update(
    id: number,
    updateRestaurantDto: UpdateRestaurantDto,
    urlProfile?: Express.Multer.File,
    urlBanner?: Express.Multer.File,
  ) {
    try {
      const { name, foodTypeId } = updateRestaurantDto;
      const res = await this.findOne(id);
      const restaurant: Partial<Restaurant> = {
        id: id,
        name,
        imageUrlPath: res.data.imageUrlPath,
        imageUrlBannerPath: res.data.imageUrlBannerPath,
      };
      if (urlProfile) {
        const { secureUrl, path } = await this.commonService.saveFile(
          urlProfile,
          { id },
          'restaurants',
          restaurant.imageUrlPath,
        );
        restaurant.imageUrlProfile = secureUrl;
        restaurant.imageUrlPath = path;
      }
      if (urlBanner) {
        const { secureUrl, path } = await this.commonService.saveFile(
          urlBanner,
          { id },
          'restaurants',
          restaurant.imageUrlBannerPath,
        );
        restaurant.imageUrlBanner = secureUrl;
        restaurant.imageUrlBannerPath = path;
      }
      await this.restaurantRepository.update(id, {
        ...restaurant,
        foodType: {
          id: foodTypeId,
        },
      });
      return true;
    } catch (error) {
      this.logger.error({
        message: 'Error updating restaurant',
        error,
      });
      throw new BadRequestException('Error updating restaurant');
    }
  }

  async updateHeadquarter(id: number, data: RestaurantHeadquarterUpdateDTO) {
    try {
      this.logger.debug(
        JSON.stringify({
          data,
        }),
      );
      const restaurant = await this.restaurantHeadquarterRepository.findOne({
        where: { id },
      });
      if (!restaurant) throw new NotFoundException('Restaurant not found');
      const dataRest = {
        address: data.address,
        phone: data.phone,
        managerName: data.managerName,
        isActive: data.isActive === 'true',
      };
      if (data.cityId) {
        dataRest['city'] = {
          id: data.cityId,
        };
      }
      await this.restaurantHeadquarterRepository.update(id, dataRest);
      return true;
    } catch (error) {
      this.logger.error({
        message: 'Error updating restaurant',
        error,
      });
      throw new BadRequestException('Error updating restaurant');
    }
  }

  remove(id: number) {
    return `This action removes a #${id} restaurant`;
  }
}
