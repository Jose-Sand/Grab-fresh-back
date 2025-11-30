import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { User } from 'src/auth/entities/user.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { RestaurantHeadquarter } from 'src/restaurants/entities/restaurantHeadquart.entity';
import { States } from './state.entity';

@Entity('cities')
export class City extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 70,
    nullable: false,
  })
  name: string;

  @ManyToOne(() => States, (s) => s.cities, { eager: true })
  state: States;

  @OneToMany(() => User, (u) => u.city)
  users: User[];

  @OneToMany(() => RestaurantHeadquarter, (rh) => rh.city)
  restaurantHeadquarters: RestaurantHeadquarter[];
}
