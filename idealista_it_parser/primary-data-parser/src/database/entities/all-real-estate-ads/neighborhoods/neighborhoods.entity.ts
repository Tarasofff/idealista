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
import { Districts, RealEstateAd } from '..';
import { NeighborhoodEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('neighborhoods', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'district.id'], { unique: true })
export class Neighborhoods implements NeighborhoodEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @ManyToOne(() => Districts, (province) => province.neighborhoods)
  @JoinColumn({ name: 'district_id' })
  district: Districts;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.neighborhood)
  realEstateAds: RealEstateAd[];
}
