import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAd } from '..';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_history', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: false, type: 'int' })
  price: number;

  @Column({ nullable: true, type: 'date' })
  date: Date;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'is_active' })
  isActive: boolean;

  @ManyToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.history)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;
}
