import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { RealEstateAd, RealEstateEnergyCertificationTitles, RealEstateEnergyConsumption } from '..';
import { RealEstateEnergyCertificationEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_energy_certification', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateEnergyCertification implements RealEstateEnergyCertificationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true, type: 'varchar' })
  text: string;

  @OneToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.energyCertification)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;

  @OneToOne(() => RealEstateEnergyConsumption, (energyConsumption) => energyConsumption.energyCertification, {
    cascade: true,
  })
  energyConsumption: RealEstateEnergyConsumption;

  @ManyToOne(() => RealEstateEnergyCertificationTitles, (title) => title.realEstateEnergyCertifications)
  @JoinColumn({ name: 'real_estate_energy_certification_title_id' })
  title: RealEstateEnergyCertificationTitles;
}
