import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd, SellerDetails } from '..';
import { OperationTypes, RealEstateOperationTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_operation_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateOperationTypes implements RealEstateOperationTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: OperationTypes;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.operation)
  realEstateAds: RealEstateAd[];

  @OneToMany(() => SellerDetails, (realEstateAds) => realEstateAds.defaultOperation)
  sellerDetails: SellerDetails[];
}
