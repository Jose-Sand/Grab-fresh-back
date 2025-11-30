import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import {
  AccountsPayable,
  AccountsReceivable,
  InvoiceItem,
  PaymentMethod,
  Provider,
  TransactionAudit,
} from '../../entities';
import { Purchase } from 'src/purchases/entities/purchase.entity';
import { User } from 'src/auth/entities/user.entity';

@Entity('invoices')
export class Invoice extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  invoiceNumber: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  entityType: string;

  @Column({
    type: 'timestamp with time zone',
    nullable: false,
  })
  emissionDate: Date;

  @Column({
    type: 'timestamp with time zone',
    nullable: false,
  })
  dueDate: Date; //Fecha de vencimiento

  //TODO change into a enum
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  invoiceType: string;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  iva: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  retention: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  icaRetention: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  ivaRetention: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  discount: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  total: number;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  status: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  additionalNotes: string;

  @ManyToOne(() => Purchase, (p) => p.invoices)
  purchase: Purchase;

  @ManyToOne(() => Provider, (p) => p.invoices)
  provider: Provider;

  @ManyToOne(() => PaymentMethod, (pm) => pm.invoices)
  paymentMethod: PaymentMethod;

  @ManyToOne(() => User, (u) => u.invoices)
  user: User;

  //* One to many with invoice items
  @OneToMany(() => AccountsPayable, (ap) => ap.invoice)
  accountsPayable: AccountsPayable[];

  @OneToMany(() => AccountsReceivable, (ar) => ar.invoice)
  accountsReceivable: AccountsReceivable[];

  @OneToMany(() => InvoiceItem, (ii) => ii.invoice)
  invoiceItems: InvoiceItem[];

  @OneToMany(() => TransactionAudit, (ta) => ta.invoice)
  transactionAudits: TransactionAudit[];
}
