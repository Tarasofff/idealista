import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateEnergyCertification } from '..';
import { RealEstateEnergyCertificationTitlesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_energy_certification_titles', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateEnergyCertificationTitles implements RealEstateEnergyCertificationTitlesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  title: string;

  @OneToMany(
    () => RealEstateEnergyCertification,
    (realEstateEnergyCertification) => realEstateEnergyCertification.title,
  )
  realEstateEnergyCertifications: RealEstateEnergyCertification[];
}
