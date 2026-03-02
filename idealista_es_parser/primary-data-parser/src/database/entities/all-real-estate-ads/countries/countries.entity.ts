import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { LocationsCodes, Provinces } from '..';
import { CountryEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('countries', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'code'], { unique: true })
export class Countries implements CountryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: false })
  code: string;

  @OneToMany(() => Provinces, (province) => province.country)
  provinces: Provinces[];

  @OneToMany(() => LocationsCodes, (locations) => locations.country)
  locationsCodes: LocationsCodes;
}
