import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import {
  RealEstateAd,
  RealEstateAdCharacteristicsDescriptionDetailFeatures,
  RealEstateAdCharacteristicsDescriptionKeys,
  RealEstateAdCharacteristicsDescriptionTitles,
} from '..';
import { RealEstateAdCharacteristicsDescriptionEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_characteristics_description', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdCharacteristicsDescription implements RealEstateAdCharacteristicsDescriptionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => RealEstateAdCharacteristicsDescriptionKeys, (key) => key.characteristicsDescriptions)
  @JoinColumn({ name: 'real_estate_ad_characteristics_description_key_id' })
  key: RealEstateAdCharacteristicsDescriptionKeys;

  @ManyToOne(() => RealEstateAdCharacteristicsDescriptionTitles, (title) => title.characteristicsDescriptions)
  @JoinColumn({ name: 'real_estate_ad_characteristics_description_title_id' })
  title: RealEstateAdCharacteristicsDescriptionTitles;

  @ManyToOne(() => RealEstateAd, (realEstateAd) => realEstateAd.characteristicsDescriptions)
  @JoinColumn({ name: 'real_estate_ad_id' })
  realEstateAd: RealEstateAd;

  @OneToMany(
    () => RealEstateAdCharacteristicsDescriptionDetailFeatures,
    (detailFeatures) => detailFeatures.characteristicsDescription,
    { cascade: true },
  )
  detailFeatures: RealEstateAdCharacteristicsDescriptionDetailFeatures[];
}
