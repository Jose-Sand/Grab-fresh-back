import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { Invoice } from '../../entities';

@Entity('providers')
export class Provider extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  nit: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  companyName: string;

  @Column({
    type: 'varchar',
    length: 50,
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
  email: string;

  @Column({
    type: 'varchar',
    array: true,
    nullable: true,
  })
  products: string[];

  @Column({
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

  @OneToMany(() => Invoice, (i) => i.provider)
  invoices: Invoice[];
}
