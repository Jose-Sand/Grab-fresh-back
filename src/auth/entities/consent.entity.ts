import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { UserConsent } from './user-consent.entity';

@Entity('consents')
export class Consent extends BaseEntity {
  @Column({
    type: 'text',
    nullable: false,
  })
  urlDocument: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 50,
  })
  name: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 10,
  })
  version: string;

  @OneToMany(() => UserConsent, (c) => c.user)
  userConsents: UserConsent[];
}
