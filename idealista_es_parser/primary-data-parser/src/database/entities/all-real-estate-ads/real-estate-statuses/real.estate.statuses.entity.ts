import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateStatusEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_statuses', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateStatuses implements RealEstateStatusEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'ad status ex: good, bad...' })
  status: string;

  @OneToMany(() => RealEstateAd, (realEstateAd) => realEstateAd.status)
  realEstateAd: RealEstateAd[];
}
