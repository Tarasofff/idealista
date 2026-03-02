import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_housing_furnitures', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateHousingFurnitures implements RealEstateHousingFurnitures {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  name: string;

  @OneToMany(() => RealEstateAd, (realEstateAd) => realEstateAd.housingFurnitures)
  realEstateAds: RealEstateAd[];
}
