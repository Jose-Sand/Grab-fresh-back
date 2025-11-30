import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { FoodType } from './foodType.entity';
import { User } from 'src/auth/entities/user.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { RestaurantHeadquarter } from './restaurantHeadquart.entity';

@Entity('restaurants')
export class Restaurant extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
    unique: true,
  })
  nit: string;

  @ManyToOne(() => FoodType, (ft) => ft.restaurants, { eager: true })
  foodType: FoodType;

  @Column({
    type: 'text',
    nullable: true,
  })
  imageUrlProfile?: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  imageUrlBanner?: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  imageUrlPath?: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  imageUrlBannerPath?: string;

  @ManyToOne(() => User, (ft) => ft.restaurants)
  user: User;

  @OneToMany(() => RestaurantHeadquarter, (rh) => rh.restaurant, {
    eager: true,
  })
  restaurantHeadquarters: RestaurantHeadquarter[];
}
