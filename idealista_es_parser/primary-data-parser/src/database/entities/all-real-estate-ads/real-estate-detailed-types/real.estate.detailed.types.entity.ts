import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { RealEstateAd, RealEstateDetailedSubTypes } from '..';
import { RealEstateDetailedTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_detailed_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateDetailedTypes implements RealEstateDetailedTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: string;

  @ManyToOne(() => RealEstateDetailedSubTypes, (realEstateAds) => realEstateAds.realEstateDetailedTypes)
  @JoinColumn({ name: 'real_estate_detailed_sub_type_id' })
  subType: RealEstateDetailedSubTypes;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.detailedType)
  realEstateAds: RealEstateAd[];
}
