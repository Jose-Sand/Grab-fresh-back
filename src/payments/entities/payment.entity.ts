import { User } from 'src/auth/entities/user.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { Purchase } from 'src/purchases/entities/purchase.entity';
import { Column, Entity, ManyToOne, OneToOne } from 'typeorm';

@Entity('payments')
export class Payment extends BaseEntity {
  @Column({
    type: 'numeric',
    nullable: false,
  })
  amount: number;

  @Column({
    type: 'text',
    nullable: false,
  })
  extraDetails: string;

  @ManyToOne(() => User, (u) => u.payments)
  user: User;

  @OneToOne(() => Purchase, (p) => p.payment)
  purchases: Purchase[];
}
