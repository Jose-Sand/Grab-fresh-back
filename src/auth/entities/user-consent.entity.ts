import { BaseEntity } from 'src/common/entities/base.entity';
import { Entity, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Consent } from './consent.entity';

@Entity('user-consents')
export class UserConsent extends BaseEntity {
  @ManyToOne(() => User, (user) => user.userConsents)
  user: User;

  @ManyToOne(() => Consent, (c) => c.userConsents)
  Consent: Consent;
}
