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
import { Municipalities, Neighborhoods, RealEstateAd } from '..';
import { DistrictEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('districts', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'municipality.id'], { unique: true })
export class Districts implements DistrictEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @ManyToOne(() => Municipalities, (municipality) => municipality.district)
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipalities;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.district)
  realEstateAds: RealEstateAd[];

  @OneToMany(() => Neighborhoods, (neighborhoods) => neighborhoods.district)
  neighborhoods: Neighborhoods[];
}
