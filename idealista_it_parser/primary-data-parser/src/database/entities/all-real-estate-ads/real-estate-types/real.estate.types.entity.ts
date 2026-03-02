import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd, SellerDetails } from '..';
import { PropertyTypes, RealEstateTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateTypes implements RealEstateTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: PropertyTypes;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.type)
  realEstateAds: RealEstateAd[];

  @OneToMany(() => SellerDetails, (sellerDetails) => sellerDetails.defaultTypology)
  sellerDetails: SellerDetails[];
}
