import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_home_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateHomeTypes implements RealEstateHomeTypes {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  type: string;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.homeType)
  realEstateAds: RealEstateAd[];
}
