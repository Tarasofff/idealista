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
import { RealEstateAd, RealEstateImageTags } from '..';
import { RealEstateImageEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_image', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateImage implements RealEstateImageEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: '[common field] direct link to image' })
  url: string;

  @Column({ nullable: true, type: 'varchar', comment: 'unique identifier of the image on the site' })
  code: string;

  @Column({ nullable: true, type: 'varchar', comment: 'link to image on site', name: 'deep_link' })
  deepLink: string;

  @Column({ nullable: true, type: 'varchar', name: 'cdn_link' })
  cdnLink: string;

  @ManyToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.images)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;

  @ManyToOne(() => RealEstateImageTags, (tag) => tag.images)
  @JoinColumn({ name: 'real_estate_image_tag_id' })
  tag: RealEstateImageTags;
}
