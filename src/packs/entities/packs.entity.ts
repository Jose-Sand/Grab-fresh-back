import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { RestaurantHeadquarter } from 'src/restaurants/entities/restaurantHeadquart.entity';
import { PackPurchase } from './packPurchase.entity';
import { PackStatus } from 'src/common/enum/status.enum';

@Entity('packs')
export class Pack extends BaseEntity {
  @ManyToOne(
    () => RestaurantHeadquarter,
    (restaurantHeadquarter) => restaurantHeadquarter.packs,
  )
  restaurantHeadquarter: RestaurantHeadquarter;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @Column({
    type: 'numeric',
    nullable: false,
    default: 0,
  })
  price: number;
  @Column({
    type: 'numeric',
    nullable: false,
    default: 0,
  })
  fullPrice: number;

  @Column({
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  timeRange: string;

  @Column({
    type: 'enum',
    enum: PackStatus,
    default: PackStatus.PENDING,
  })
  status: PackStatus;

  @Column({
    type: 'date',
    nullable: true,
  })
  date: Date;

  @OneToMany(() => PackPurchase, (packPurchase) => packPurchase.pack)
  packPurchases: PackPurchase[];
}
