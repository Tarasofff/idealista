import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateAdStatesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_states', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdStates implements RealEstateAdStatesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'ad state' })
  state: string;

  @OneToMany(() => RealEstateAd, (realEstateAds) => realEstateAds.state)
  realEstateAds: RealEstateAd[];
}
