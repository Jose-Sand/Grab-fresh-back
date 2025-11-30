import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { Invoice } from '../../entities';

@Entity('invoice_items')
export class InvoiceItem extends BaseEntity {
  @Column({
    type: 'text',
    nullable: false,
  })
  description: string;

  @Column({
    type: 'int',
    nullable: false,
  })
  quantity: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  unitPrice: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  iva: number;

  @Column({
    type: 'numeric',
    nullable: false,
  })
  subtotal: number;

  //* Relationship Many to one
  @ManyToOne(() => Invoice, (invoice) => invoice.invoiceItems)
  invoice: Invoice;
}
