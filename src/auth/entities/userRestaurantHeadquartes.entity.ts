import { BaseEntity } from 'src/common/entities/base.entity';
import { Entity, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { RestaurantHeadquarter } from 'src/restaurants/entities/restaurantHeadquart.entity';

@Entity('user_restaurant_headquarters')
export class UserRestaurantHeadquarters extends BaseEntity {
  @ManyToOne(() => User, (u) => u.userRestaurantHeadquarters)
  user: User;

  @ManyToOne(() => RestaurantHeadquarter, (r) => r.userRestaurantHeadquarters)
  restaurantHeadquarter: RestaurantHeadquarter;
}
