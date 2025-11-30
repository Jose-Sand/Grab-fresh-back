import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Invoice } from '../../entities';
import { User } from 'src/auth/entities/user.entity';

@Entity('transaction_audits')
export class TransactionAudit extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  modificationType: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  details: string;

  @ManyToOne(() => Invoice, (i) => i.transactionAudits)
  invoice: Invoice;

  @ManyToOne(() => User, (u) => u.transactionAudits)
  user: User;
}
