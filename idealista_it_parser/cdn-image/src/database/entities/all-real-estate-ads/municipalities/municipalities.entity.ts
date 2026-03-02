import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Districts, Provinces, RealEstateAd } from '..';
import { MunicipalityEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Entity('municipalities', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'province.id'], { unique: true })
export class Municipalities implements MunicipalityEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @ManyToOne(() => Provinces, (province) => province.municipality)
  @JoinColumn({ name: 'province_id' })
  province: Provinces;

  @OneToMany(() => Districts, (district) => district.municipality)
  district: Districts[];

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.municipality)
  realEstateAds: RealEstateAd[];
}
