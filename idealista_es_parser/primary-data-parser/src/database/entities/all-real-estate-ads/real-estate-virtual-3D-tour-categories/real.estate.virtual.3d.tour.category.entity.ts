import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateVirtual3DTour } from '..';
import { RealEstateVirtual3DTourCategoriesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_virtual_3d_tour_categories', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateVirtual3DTourCategories implements RealEstateVirtual3DTourCategoriesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => RealEstateVirtual3DTour, (propertyVirtual3DTours) => propertyVirtual3DTours.category)
  propertyVirtual3DTours: RealEstateVirtual3DTour[];
}
