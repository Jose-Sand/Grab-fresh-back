import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { Role } from './role.entity';
import { City } from 'src/country/entities/city.entity';
import { Restaurant } from 'src/restaurants/entities/restaurant.entity';
import { UserConsent } from './user-consent.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { Purchase } from 'src/purchases/entities/purchase.entity';
import { Payment } from 'src/payments/entities/payment.entity';
import { UserRestaurantHeadquarters } from './userRestaurantHeadquartes.entity';
import { Invoice, TransactionAudit } from 'src/legal/core/entities';

@Entity('users')
export class User extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
    nullable: false,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    select: false,
  })
  password: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  lastName: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  phone: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  address: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  urlProfile: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  profilePath: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

  @Column({
    type: 'boolean',
    default: false,
  })
  isChangePassword: boolean;

  //* Many to one relationship
  @ManyToOne(() => Role, (role) => role.user, { eager: true })
  role: Role;

  @ManyToOne(() => City, (c) => c.users, { eager: true })
  city: City;

  //* One to many relationship
  @OneToMany(() => Restaurant, (r) => r.user, { eager: true })
  restaurants: Restaurant[];

  @OneToMany(() => UserConsent, (c) => c.user)
  userConsents: UserConsent[];

  @OneToMany(() => Purchase, (p) => p.user)
  purchases: Purchase[];

  @OneToMany(() => Payment, (p) => p.user)
  payments: Payment[];

  @OneToMany(() => UserRestaurantHeadquarters, (ur) => ur.user)
  userRestaurantHeadquarters: UserRestaurantHeadquarters[];

  @OneToMany(() => TransactionAudit, (ta) => ta.user)
  transactionAudits: TransactionAudit[];

  @OneToMany(() => Invoice, (i) => i.user)
  invoices: Invoice[];
}
