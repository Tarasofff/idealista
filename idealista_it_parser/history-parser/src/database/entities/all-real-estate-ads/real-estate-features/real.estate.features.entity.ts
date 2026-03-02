import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateFeaturesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_features', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateFeatures implements RealEstateFeaturesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_parking_space' })
  hasParkingSpace: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'is_parking_space_included_in_price' })
  isParkingSpaceIncludedInPrice: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_terrace' })
  hasTerrace: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_lift' })
  hasLift: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_box_room' })
  hasBoxRoom: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_garden' })
  hasGarden: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_swimming_pool' })
  hasSwimmingPool: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'has_air_conditioning' })
  hasAirConditioning: boolean;

  @OneToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.features)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;
}
