import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAdCharacteristicsDescription } from '..';
import { RealEstateAdCharacteristicsDescriptionTitlesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_characteristics_description_titles', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdCharacteristicsDescriptionTitles
  implements RealEstateAdCharacteristicsDescriptionTitlesEntity
{
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  title: string;

  @OneToMany(
    () => RealEstateAdCharacteristicsDescription,
    (characteristicsDescriptions) => characteristicsDescriptions.title,
  )
  characteristicsDescriptions: RealEstateAdCharacteristicsDescription[];
}
