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
  Tree,
} from 'typeorm';
import { Districts, Municipalities, Neighborhoods, RealEstateVideo } from '..';

import { DatabaseConnectionNames } from 'src/libs/constants';
import { RealEstateAdEntity } from 'src/libs/types';

@Entity('real_estate_ad', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Tree('adjacency-list')
export class RealEstateAd implements RealEstateAdEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'unique identifier of the ad on the site' })
  code: string;

  @Column({ nullable: true, type: 'varchar', comment: 'ad description' })
  description: string;

  @Column({ nullable: true, type: 'varchar', comment: 'link to view' })
  url: string;

  @Column({ nullable: true, type: 'varchar', name: 'room_count', comment: 'number of rooms' })
  roomCount: string;

  @Column({ nullable: true, type: 'varchar', name: 'bath_count', comment: 'number of bathrooms' })
  bathroomCount: string;

  @Column({ nullable: true, type: 'varchar', name: 'promo_name', comment: 'promo name' })
  promoName: string;

  @Column({ nullable: true, type: 'varchar', comment: 'floor on which the premise is located' })
  floor: string;

  @Column({ nullable: false, default: false, type: 'boolean', comment: 'Is the ad an auction' })
  isAuction: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, comment: 'is the secondary data updated' })
  updated: boolean;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'premise_area',
    comment: 'premise area',
  })
  premiseArea: string;

  @Column({ nullable: false, type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'plot_of_land_area',
    comment: 'plot of land area ',
  })
  plotOfLandArea: string;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'premise_living_area',
    comment: 'living area',
  })
  premiseLivingArea: string;

  @Column({ nullable: true, type: 'varchar', name: 'deep_link', comment: 'link to ad on agency site' })
  deepLink: string;

  @Column({ nullable: true, type: 'varchar', comment: 'real estate address' })
  address: string;

  @OneToMany(() => RealEstateVideo, (videos) => videos.realEstateAd)
  videos: RealEstateVideo[];

  @ManyToOne(() => Districts, (district) => district.realEstateAds)
  @JoinColumn({ name: 'district_id' })
  district: Districts;

  @ManyToOne(() => Neighborhoods, (neighborhood) => neighborhood.realEstateAds)
  @JoinColumn({ name: 'neighborhood_id' })
  neighborhood: Neighborhoods;

  @ManyToOne(() => Municipalities, (municipality) => municipality.realEstateAds)
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipalities;
}
