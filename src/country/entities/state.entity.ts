import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { Country } from './country.entity';
import { BaseEntity } from 'src/common/entities/base.entity';
import { City } from './city.entity';

@Entity('states')
export class States extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: false,
  })
  stateCode: string;

  @ManyToOne(() => Country, (c) => c.states, { eager: true })
  country: Country;

  @OneToMany(() => City, (c) => c.state)
  cities: City[];
}
