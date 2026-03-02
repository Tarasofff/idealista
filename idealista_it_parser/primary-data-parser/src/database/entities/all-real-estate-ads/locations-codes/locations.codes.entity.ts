import {
  Entity,
  Index,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Countries } from '../countries/countries.entity';
import { RealEstateAd } from '../real-estate-ad/real.estate.ad.entity';
import { LocationsCodesEntity } from 'src/libs/types';

@Entity('locations_codes', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['code', 'country.id'], { unique: true })
export class LocationsCodes implements LocationsCodesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  code: string;

  @ManyToOne(() => Countries, (country) => country.locationsCodes)
  @JoinColumn({ name: 'country_id' })
  country: Countries;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.locationCode)
  realEstateAds: RealEstateAd[];
}
