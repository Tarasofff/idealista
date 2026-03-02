import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Countries, Municipalities } from '..';
import { ProvinceEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Entity('provinces', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'country.id'], { unique: true })
export class Provinces implements ProvinceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @ManyToOne(() => Countries, (country) => country.provinces)
  @JoinColumn({ name: 'country_id' })
  country: Countries;

  @OneToMany(() => Municipalities, (municipality) => municipality.province)
  municipality: Municipalities[];
}
