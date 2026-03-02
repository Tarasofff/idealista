import { Entity, Index, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Column, OneToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateAdPromotionTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_promotion_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdPromotionTypes implements RealEstateAdPromotionTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: string;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.promotionType)
  realEstateAds: RealEstateAd[];
}
