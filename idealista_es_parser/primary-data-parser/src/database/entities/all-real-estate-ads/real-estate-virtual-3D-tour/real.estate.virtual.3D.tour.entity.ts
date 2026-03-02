import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAd, RealEstateVirtual3DTourCategories, RealEstateVirtual3DTourTypes } from '..';
import { RealEstateVirtual3DTourEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_virtual_3D_tour', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateVirtual3DTour implements RealEstateVirtual3DTourEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  url: string;

  @Column({ nullable: true, type: 'varchar' })
  thumbnail: string;

  @ManyToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.virtual3DTours)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;

  @ManyToOne(() => RealEstateVirtual3DTourCategories, (category) => category.propertyVirtual3DTours)
  @JoinColumn({ name: 'real_estate_virtual_3d_tour_category_id' })
  category: RealEstateVirtual3DTourCategories;

  @ManyToOne(() => RealEstateVirtual3DTourTypes, (type) => type.propertyVirtual3DTours)
  @JoinColumn({ name: 'real_estate_virtual_3d_tour_type_id' })
  type: RealEstateVirtual3DTourTypes;
}
