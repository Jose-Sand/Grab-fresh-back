import { Module } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { RestaurantsController } from './restaurants.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoodType } from './entities/foodType.entity';
import { Restaurant } from './entities/restaurant.entity';
import { RestaurantHeadquarter } from './entities/restaurantHeadquart.entity';
import { AuthModule } from 'src/auth/auth.module';
import { CommonModule } from 'src/common/common.module';

@Module({
  controllers: [RestaurantsController],
  providers: [RestaurantsService],
  imports: [
    TypeOrmModule.forFeature([FoodType, Restaurant, RestaurantHeadquarter]),
    AuthModule,
    CommonModule,
  ],
})
export class RestaurantsModule {}
