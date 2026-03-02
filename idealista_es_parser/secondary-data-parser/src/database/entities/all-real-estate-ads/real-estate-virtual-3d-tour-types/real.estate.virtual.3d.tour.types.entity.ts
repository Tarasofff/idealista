import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateVirtual3DTour } from '..';
import { RealEstateVirtual3DTourTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_virtual_3d_tour_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateVirtual3DTourTypes implements RealEstateVirtual3DTourTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  type: string;

  @OneToMany(() => RealEstateVirtual3DTour, (propertyVirtual3DTours) => propertyVirtual3DTours.type)
  propertyVirtual3DTours: RealEstateVirtual3DTour[];
}
