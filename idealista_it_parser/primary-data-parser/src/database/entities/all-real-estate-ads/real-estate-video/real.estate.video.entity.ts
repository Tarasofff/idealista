import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateVideoEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_video', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateVideo implements RealEstateVideoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: '[common field] direct link to video' })
  url: string;

  @Column({ nullable: true, type: 'boolean', name: 'is_professional_video' })
  isProfessionalVideo: boolean;

  @Column({ nullable: true, type: 'varchar' })
  thumbnail: string;

  @Column({ nullable: true, type: 'varchar', comment: 'unique identifier of the video on the site' })
  code: string;

  @Column({ nullable: true, type: 'varchar', comment: 'link to video on site', name: 'deep_link' })
  deepLink: string;

  @Column({ nullable: true, type: 'varchar', name: 'cdn_link' })
  cdnLink: string;

  @ManyToOne(() => RealEstateAd, (property) => property.videos)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;
}
