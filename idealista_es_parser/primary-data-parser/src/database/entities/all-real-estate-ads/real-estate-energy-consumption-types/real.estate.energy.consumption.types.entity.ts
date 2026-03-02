import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateEnergyConsumption } from '..';
import { RealEstateEnergyConsumptionTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_energy_consumption_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateEnergyConsumptionTypes implements RealEstateEnergyConsumptionTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  type: string;

  @OneToMany(() => RealEstateEnergyConsumption, (energyConsumption) => energyConsumption.type)
  energyConsumption: RealEstateEnergyConsumption[];
}
