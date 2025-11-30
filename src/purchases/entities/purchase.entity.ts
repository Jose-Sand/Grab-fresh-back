import { User } from 'src/auth/entities/user.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { Invoice } from 'src/legal/core/entities';
import { Payment } from 'src/payments/entities/payment.entity';
import { PackPurchase } from 'src/packs/entities/packPurchase.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';

@Entity('purchases')
export class Purchase extends BaseEntity {
  @Column({
    type: 'int',
    nullable: false,
  })
  quantity: number;

  @ManyToOne(() => User, (u) => u.purchases)
  user: User;

  @OneToOne(() => Payment, (p) => p.purchases)
  @JoinColumn()
  payment: Payment;

  @OneToMany(() => Invoice, (i) => i.purchase)
  invoices: Invoice[];

  @OneToMany(() => PackPurchase, (pp) => pp.purchase)
  packPurchases: PackPurchase[];
}
