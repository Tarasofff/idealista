import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm';
import { RealEstateAdCharacteristicsDescription } from '..';
import { RealEstateAdCharacteristicsDescriptionKeysEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad_characteristics_description_keys', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class RealEstateAdCharacteristicsDescriptionKeys implements RealEstateAdCharacteristicsDescriptionKeysEntity {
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
    () => RealEstateAdCharacteristicsDescription,
    (characteristicsDescriptions) => characteristicsDescriptions.key,
  )
  characteristicsDescriptions: RealEstateAdCharacteristicsDescription[];
}
