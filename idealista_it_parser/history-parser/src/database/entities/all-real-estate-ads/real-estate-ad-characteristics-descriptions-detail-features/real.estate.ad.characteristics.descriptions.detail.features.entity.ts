import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys } from '../real-estate-ad-characteristics-descriptions-detail-features-keys/real.estate.ad.characteristics.descriptions.detail.features.keys.entity';
import { RealEstateAdCharacteristicsDescription } from '..';
import { RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_characteristics_description_detail_features', {
  schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
})
export class RealEstateAdCharacteristicsDescriptionDetailFeatures
  implements RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity
{
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'varchar', nullable: false })
  phrase: string;

  @ManyToOne(
    () => RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys,
    (key) => key.characteristicsDescriptionDetailFeatures,
  )
  @JoinColumn({ name: 'real_estate_characteristics_description_detail_features_key_id' })
  key: RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys;

  @ManyToOne(
    () => RealEstateAdCharacteristicsDescription,
    (characteristicsDescription) => characteristicsDescription.detailFeatures,
  )
  @JoinColumn({ name: 'real_estate_ad_characteristics_description_id' })
  characteristicsDescription: RealEstateAdCharacteristicsDescription;
}
