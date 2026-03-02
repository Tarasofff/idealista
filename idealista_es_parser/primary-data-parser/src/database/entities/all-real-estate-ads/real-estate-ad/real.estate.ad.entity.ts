import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
  OneToOne,
  OneToMany,
  JoinTable,
  ManyToMany,
  Tree,
  TreeChildren,
  TreeParent,
} from 'typeorm';
import {
  Districts,
  LocationsCodes,
  Municipalities,
  Neighborhoods,
  RealEstateAdCharacteristicsDescription,
  RealEstateAdHistory,
  RealEstateAdStates,
  RealEstateDetailedTypes,
  RealEstateEnergyCertification,
  RealEstateExtendedTypes,
  RealEstateFeatures,
  RealEstateHomeTypes,
  RealEstateHousingFurnitures,
  RealEstateImage,
  RealEstateLabels,
  RealEstateOperationTypes,
  RealEstateStatuses,
  RealEstateSuggestedText,
  RealEstateTypes,
  RealEstateVideo,
  RealEstateVirtual3DTour,
  SellerContacts,
} from '..';
import { RealEstateAdEntity } from 'src/libs/types';
import { RealEstateAdPromotionTypes } from '../real-estate-promotion-types/real.estate.ad.promotion.types.entity';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('real_estate_ad', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Tree('adjacency-list')
export class RealEstateAd implements RealEstateAdEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'unique identifier of the ad on the site' })
  code: string;

  @Column({ nullable: true, type: 'varchar', comment: 'ad description' })
  description: string;

  @Column({ nullable: true, type: 'varchar', comment: 'link to view' })
  url: string;

  @Column({ nullable: true, type: 'varchar', name: 'room_count', comment: 'number of rooms' })
  roomCount: string;

  @Column({ nullable: true, type: 'varchar', name: 'bath_count', comment: 'number of bathrooms' })
  bathroomCount: string;

  @Column({ nullable: true, type: 'varchar', name: 'promo_name', comment: 'promo name' })
  promoName: string;

  @Column({ nullable: true, type: 'varchar', comment: 'floor on which the premise is located' })
  floor: string;

  @Column({ nullable: false, default: false, type: 'boolean', comment: 'Is the ad an auction' })
  isAuction: boolean;

  @Column({ nullable: false, type: 'boolean', default: false, comment: 'is the secondary data updated' })
  updated: boolean;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'premise_area',
    comment: 'premise area',
  })
  premiseArea: string;

  @Column({ nullable: false, type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'plot_of_land_area',
    comment: 'plot of land area ',
  })
  plotOfLandArea: string;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'premise_living_area',
    comment: 'living area',
  })
  premiseLivingArea: string;

  @Column({ nullable: true, type: 'varchar', name: 'deep_link', comment: 'link to ad on agency site' })
  deepLink: string;

  @Column({ nullable: true, type: 'varchar', comment: 'real estate address' })
  address: string;

  @ManyToOne(() => SellerContacts, (contact) => contact.realEstateAd)
  @JoinColumn({ name: 'seller_contact_id' })
  contact: SellerContacts;

  @OneToMany(() => RealEstateVideo, (videos) => videos.realEstateAd)
  videos: RealEstateVideo[];

  @OneToMany(() => RealEstateImage, (images) => images.realEstateAd)
  images: RealEstateImage[];

  @OneToMany(() => RealEstateVirtual3DTour, (virtual3DTours) => virtual3DTours.realEstateAd)
  virtual3DTours: RealEstateVirtual3DTour[];

  @ManyToOne(() => RealEstateAdStates, (state) => state.realEstateAds)
  @JoinColumn({ name: 'real_estate_ad_state_id' })
  state: RealEstateAdStates;

  @OneToMany(() => RealEstateAdHistory, (history) => history.realEstateAd)
  history: RealEstateAdHistory[];

  @ManyToOne(() => RealEstateExtendedTypes, (type) => type.realEstateAds)
  @JoinColumn({ name: 'real_estate_extended_type_id' })
  extendedType: RealEstateExtendedTypes;

  @ManyToOne(() => RealEstateTypes, (type) => type.realEstateAds)
  @JoinColumn({ name: 'real_estate_type_id' })
  type: RealEstateTypes;

  @ManyToOne(() => RealEstateDetailedTypes, (detailedType) => detailedType.realEstateAds)
  @JoinColumn({ name: 'real_estate_detailed_type_id' })
  detailedType: RealEstateDetailedTypes;

  @ManyToOne(() => Districts, (district) => district.realEstateAds)
  @JoinColumn({ name: 'district_id' })
  district: Districts;

  @ManyToOne(() => Neighborhoods, (neighborhood) => neighborhood.realEstateAds)
  @JoinColumn({ name: 'neighborhood_id' })
  neighborhood: Neighborhoods;

  @ManyToOne(() => Municipalities, (municipality) => municipality.realEstateAds)
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipalities;

  @ManyToOne(() => RealEstateOperationTypes, (operation) => operation.realEstateAds)
  @JoinColumn({ name: 'real_estate_operation_type_id' })
  operation: RealEstateOperationTypes;

  @OneToOne(() => RealEstateFeatures, (features) => features.realEstateAd, { cascade: true })
  features: RealEstateFeatures;

  @ManyToMany(() => RealEstateLabels, (label) => label.realEstateAds)
  @JoinTable({
    name: 'real_estate_ad_labels',
    joinColumn: { name: 'real_estate_ad_details_id' },
    inverseJoinColumn: { name: 'real_estate_label_id' },
  })
  labels: RealEstateLabels[];

  @OneToOne(() => RealEstateSuggestedText, (suggestedText) => suggestedText.realEstateAd, { cascade: true })
  suggestedText: RealEstateSuggestedText;

  @ManyToOne(() => RealEstateStatuses, (status) => status.realEstateAd)
  @JoinColumn({ name: 'real_estate_status_id' })
  status: RealEstateStatuses;

  @OneToOne(() => RealEstateEnergyCertification, (energyCertification) => energyCertification.realEstateAd, {
    cascade: true,
  })
  energyCertification: RealEstateEnergyCertification;

  @ManyToOne(() => RealEstateHousingFurnitures, (housingFurnitures) => housingFurnitures.realEstateAds)
  @JoinColumn({ name: 'real_estate_housing_furniture_id' })
  housingFurnitures: RealEstateHousingFurnitures;

  @ManyToOne(() => RealEstateHomeTypes, (homeType) => homeType.realEstateAds)
  @JoinColumn({ name: 'real_estate_home_type_id' })
  homeType: RealEstateHomeTypes;

  @TreeChildren({ cascade: true })
  promotionProperties: RealEstateAd[];

  @TreeParent()
  @JoinColumn({ name: 'real_estate_ad_promotion_id' })
  promotion: RealEstateAd;

  @ManyToOne(() => RealEstateAdPromotionTypes, (promotionType) => promotionType.realEstateAds)
  @JoinColumn({ name: 'real_estate_ad_promotion_type_id' })
  promotionType: RealEstateAdPromotionTypes;

  @ManyToOne(() => LocationsCodes, (locationCode) => locationCode.realEstateAds)
  @JoinColumn({ name: 'locations_codes_id' })
  locationCode: LocationsCodes;

  @OneToMany(
    () => RealEstateAdCharacteristicsDescription,
    (characteristicsDescriptions) => characteristicsDescriptions.realEstateAd,
    { cascade: true },
  )
  characteristicsDescriptions: RealEstateAdCharacteristicsDescription[];
}
