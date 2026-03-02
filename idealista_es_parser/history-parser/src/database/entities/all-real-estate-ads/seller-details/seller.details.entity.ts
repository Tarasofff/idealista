import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Column,
  OneToOne,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { RealEstateOperationTypes, RealEstateTypes, Seller } from '..';
import { SellerDetailsEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('seller_details', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class SellerDetails implements SellerDetailsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true, type: 'varchar', name: 'corporate_phrase' })
  corporatePhrase: string;

  @Column({ nullable: true, type: 'varchar', name: 'corporate_video_url' })
  corporateVideoUrl: string;

  @Column({ nullable: true, type: 'varchar', name: 'license_code' })
  licenseCode: string;

  @Column({ nullable: true, type: 'varchar', name: 'agency_url' })
  agencyUrl: string;

  @Column({ nullable: true, type: 'varchar', name: 'main_image_url' })
  mainImageUrl: string;

  @Column({ nullable: true, type: 'varchar', name: 'main_trademark_url' })
  mainTrademarkUrl: string;

  @Column({ nullable: true, type: 'varchar', name: 'agency_logo' })
  agencyLogo: string;

  @Column({ nullable: true, type: 'varchar', name: 'external_reference' })
  externalReference: string;

  @Column({ nullable: true, type: 'varchar', name: 'commercial_data_code' })
  commercialDataCode: string;

  @Column({ nullable: true, type: 'varchar', name: 'active_since_year' })
  activeSinceYear: string;

  @Column({ nullable: false, default: false, type: 'boolean', name: 'is_bank' })
  isBank: boolean;

  @Column({ nullable: false, default: false, type: 'boolean' })
  professional: boolean;

  @OneToOne(() => Seller, (seller) => seller.details)
  @JoinColumn({ name: 'seller_id' })
  seller: Seller;

  @ManyToOne(() => RealEstateTypes, (defaultTypology) => defaultTypology.sellerDetails)
  @JoinColumn({ name: 'real_estate_type_id' })
  defaultTypology: RealEstateTypes;

  @ManyToOne(() => RealEstateOperationTypes, (defaultOperation) => defaultOperation.sellerDetails)
  @JoinColumn({ name: 'real_estate_operation_type_id' })
  defaultOperation: RealEstateOperationTypes;
}
