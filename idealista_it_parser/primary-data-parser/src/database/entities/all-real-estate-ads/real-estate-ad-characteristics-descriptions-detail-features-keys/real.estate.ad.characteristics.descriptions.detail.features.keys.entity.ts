import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAdCharacteristicsDescriptionDetailFeatures } from '..';
import { RealEstateAdCharacteristicsDescriptionDetailFeaturesKeysEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_characteristics_description_detail_features_keys', {
  schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
})
export class RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys
  implements RealEstateAdCharacteristicsDescriptionDetailFeaturesKeysEntity
{
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  key: string;

  @OneToMany(
    () => RealEstateAdCharacteristicsDescriptionDetailFeatures,
    (characteristicsDescriptionDetailFeatures) => characteristicsDescriptionDetailFeatures.key,
  )
  characteristicsDescriptionDetailFeatures: RealEstateAdCharacteristicsDescriptionDetailFeatures[];
}
