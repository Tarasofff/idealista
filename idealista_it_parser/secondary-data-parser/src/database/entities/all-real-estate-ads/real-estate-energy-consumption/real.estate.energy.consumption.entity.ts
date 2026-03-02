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
import { RealEstateEnergyCertification, RealEstateEnergyConsumptionTypes } from '..';
import { RealEstateEnergyConsumptionEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_energy_consumption', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateEnergyConsumption implements RealEstateEnergyConsumptionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true, type: 'varchar' })
  prefix: string;

  @OneToOne(() => RealEstateEnergyCertification, (energyCertification) => energyCertification.energyConsumption)
  @JoinColumn({ name: 'real_estate_energy_certification_id' })
  energyCertification: RealEstateEnergyCertification;

  @ManyToOne(() => RealEstateEnergyConsumptionTypes, (type) => type.energyConsumption)
  @JoinColumn({ name: 'real_estate_energy_consumption_type_id' })
  type: RealEstateEnergyConsumptionTypes;
}
