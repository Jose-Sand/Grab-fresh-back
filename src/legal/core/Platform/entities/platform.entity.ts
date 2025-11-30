import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { PaymentMethod } from '../../entities';

@Entity('platforms')
export class Platform extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  code: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  country: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  platformType: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  contact: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

  @OneToMany(() => PaymentMethod, (p) => p.platform)
  paymentMethods: PaymentMethod[];
}
