import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  Index,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { RealEstateAd, Seller } from '..';
import { SellerContactEntity } from 'src/libs/types';
import { defaultSellerContactValue } from 'src/app/ads/constants';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('seller_contacts', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
@Index(['name', 'phone', 'seller.id'], { unique: true })
export class SellerContacts implements SellerContactEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: false, type: 'varchar', comment: 'contact name', default: defaultSellerContactValue })
  name: string;

  @Column({ nullable: false, type: 'varchar', comment: 'contact phone', default: defaultSellerContactValue })
  phone: string;

  @ManyToOne(() => Seller, (seller) => seller.contacts)
  @JoinColumn({ name: 'seller_id' })
  seller: Seller;

  @OneToMany(() => RealEstateAd, (realEstateAd) => realEstateAd.contact)
  realEstateAd: RealEstateAd[];
}
