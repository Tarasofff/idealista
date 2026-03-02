import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateDetailedTypes } from '..';
import { RealEstateDetailedSubTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_detailed_sub_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateDetailedSubTypes implements RealEstateDetailedSubTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: string;

  @OneToMany(() => RealEstateDetailedTypes, (realEstateDetailedTypes) => realEstateDetailedTypes.subType)
  realEstateDetailedTypes: RealEstateDetailedTypes[];
}
