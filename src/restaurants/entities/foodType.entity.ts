import { Column, Entity, OneToMany } from 'typeorm';
import { Restaurant } from './restaurant.entity';
import { BaseEntity } from 'src/common/entities/base.entity';

@Entity('food_types')
export class FoodType extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

  @OneToMany(() => Restaurant, (r) => r.foodType)
  restaurants: Restaurant[];
}
