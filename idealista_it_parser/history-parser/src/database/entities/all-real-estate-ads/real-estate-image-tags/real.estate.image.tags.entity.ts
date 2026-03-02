import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateImage } from '..';
import { RealEstateImageTagEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_image_tags', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateImageTags implements RealEstateImageTagEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  tag: string;

  @OneToMany(() => RealEstateImage, (image) => image.tag)
  images: RealEstateImage[];
}
