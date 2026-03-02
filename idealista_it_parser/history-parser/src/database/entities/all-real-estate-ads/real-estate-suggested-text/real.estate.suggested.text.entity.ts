import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateSuggestedTextEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_suggested_text', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateSuggestedText implements RealEstateSuggestedTextEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true, type: 'varchar' })
  subtitle: string;

  @Column({ nullable: true, type: 'varchar' })
  title: string;

  @Column({ nullable: true, type: 'varchar' })
  description: string;

  @OneToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.suggestedText)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;
}
