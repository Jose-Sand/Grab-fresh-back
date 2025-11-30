import { Column, Entity, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { BaseEntity } from 'src/common/entities/base.entity';

@Entity('roles')
export class Role extends BaseEntity {
  @Column({
    type: 'varchar',
    length: 10,
    nullable: false,
  })
  name: string;

  @OneToMany(() => User, (user) => user.role)
  user: User[];
}
