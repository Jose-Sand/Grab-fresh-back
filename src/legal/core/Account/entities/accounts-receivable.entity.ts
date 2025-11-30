import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Invoice } from '../../entities';

@Entity('accounts_receivable')
export class AccountsReceivable extends BaseEntity {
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
    type: 'timestamp with time zone',
    nullable: false,
  })
  dueDate: Date;

  //TODO create enumn for status
  @Column({
    type: 'text',
    nullable: false,
  })
  status: string;

  //TODO make connection with invoice
  @ManyToOne(() => Invoice, (i) => i.accountsReceivable)
  invoice: Invoice;
}
