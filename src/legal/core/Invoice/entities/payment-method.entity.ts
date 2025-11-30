import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { Invoice, Platform } from '../../entities';

@Entity('payment_methods')
export class PaymentMethod extends BaseEntity {
  //TODO is a enum?
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  paymentMode: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  paymentReferent: string;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  paymentAmount: number;

  @Column({
    type: 'timestamp with time zone',
    nullable: false,
  })
  paymentDate: Date;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  paymentStatus: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  description: string;

  @ManyToOne(() => Platform, (platform) => platform.paymentMethods)
  platform: Platform;

  @OneToMany(() => Invoice, (i) => i.paymentMethod)
  invoices: Invoice[];
}
