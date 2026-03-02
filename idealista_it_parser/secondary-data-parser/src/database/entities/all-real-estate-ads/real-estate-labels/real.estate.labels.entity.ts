import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, ManyToMany } from 'typeorm';
import { RealEstateAd } from '..';
import { RealEstateLabelEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_labels', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateLabels implements RealEstateLabelEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @Column({ nullable: true, type: 'varchar' })
  text: string;

  @ManyToMany(() => RealEstateAd, (property) => property.labels)
  realEstateAds: RealEstateAd[];
}
