import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Invoice } from '../../Invoice/entities/invoice.entity';

@Entity('accounts_payable')
export class AccountsPayable extends BaseEntity {
  @Column({
    type: 'numeric',
    nullable: false,
  })
  totalAmount: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  outstandingBalance: number;

  @Column({
    type: 'text',
    nullable: false,
  })
  proofOfPayment: string;

  @Column({
    type: 'timestamp with time zone',
    nullable: false,
  })
  paymentDate: Date;

  @Column({
    type: 'timestamp with time zone',
    nullable: false,
  })
  expirationDate: Date;

  //TODO create a enum for this
  @Column({
    type: 'text',
    nullable: false,
  })
  status: string;

  //* Many to one relationships
  @ManyToOne(() => Invoice, (i) => i.accountsPayable)
  invoice: Invoice;
}
