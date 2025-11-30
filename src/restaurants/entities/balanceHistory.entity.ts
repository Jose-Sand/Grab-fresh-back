import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { RestaurantHeadquarter } from './restaurantHeadquart.entity';

@Entity('balance_history')
export class BalanceHistory extends BaseEntity {
  @Column({
    type: 'numeric',
    nullable: false,
  })
  currentAmount: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  historicalAmount: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  commission: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  retentions: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  productSales: number;

  @ManyToOne(() => RestaurantHeadquarter, (rh) => rh.balanceHistories)
  restaurantHeadquarter: RestaurantHeadquarter;
}
