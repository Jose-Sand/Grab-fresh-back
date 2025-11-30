import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entity';
import { States } from './state.entity';

@Entity('countries')
export class Country extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  phoneCode: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  emojiU: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  native: string;

  @OneToMany(() => States, (c) => c.country)
  states: States[];
}
