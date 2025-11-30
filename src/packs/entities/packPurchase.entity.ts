import { Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Pack } from './packs.entity';
import { Purchase } from 'src/purchases/entities/purchase.entity';

@Entity('pack_purchases')
export class PackPurchase {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => Pack, (pack) => pack.packPurchases)
  pack: Pack;

  @ManyToOne(() => Purchase, (purchase) => purchase.packPurchases)
  purchase: Purchase;
}
