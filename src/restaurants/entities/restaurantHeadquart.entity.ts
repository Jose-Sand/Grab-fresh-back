import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { Restaurant } from './restaurant.entity';
import { City } from 'src/country/entities/city.entity';
import { Pack } from 'src/packs/entities/packs.entity';
import { UserRestaurantHeadquarters } from 'src/auth/entities/userRestaurantHeadquartes.entity';
import { BalanceHistory } from './balanceHistory.entity';

@Entity('restaurant_headquarters')
export class RestaurantHeadquarter extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  name?: string;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  address: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  phone: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  managerName: string;

  @Column({
    type: 'numeric',
    nullable: false,
    default: 0,
  })
  balance: number;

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
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

  @Column({
    type: 'numeric',
    default: 0,
  })
  commission: number;

  //* Many to one relationship

  @ManyToOne(() => Restaurant, (r) => r.restaurantHeadquarters)
  restaurant: Restaurant;

  @ManyToOne(() => City, (c) => c.restaurantHeadquarters, { eager: true })
  city: City;

  // * One to many relationship
  @OneToMany(() => Pack, (p) => p.restaurantHeadquarter)
  packs: Pack[];

  @OneToMany(() => UserRestaurantHeadquarters, (ur) => ur.restaurantHeadquarter)
  userRestaurantHeadquarters: UserRestaurantHeadquarters[];

  @OneToMany(() => BalanceHistory, (b) => b.restaurantHeadquarter)
  balanceHistories: BalanceHistory[];

  @OneToMany(() => Pack, (p) => p.restaurantHeadquarter)
  products: Pack[];
}
