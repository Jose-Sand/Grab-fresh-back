import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  AccountsPayable,
  AccountsReceivable,
  Invoice,
  InvoiceItem,
  PaymentMethod,
  Platform,
  Provider,
  TransactionAudit,
} from './entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AccountsPayable,
      AccountsReceivable,
      Invoice,
      InvoiceItem,
      PaymentMethod,
      Platform,
      Provider,
      TransactionAudit,
    ]),
  ],
  controllers: [],
  providers: [],
})
export class CoreLegalModule {}
