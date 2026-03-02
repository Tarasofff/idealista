import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Seller } from '..';
import { SellerAddressEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('seller_address', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class SellerAddress implements SellerAddressEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true, type: 'varchar', name: 'street_name' })
  streetName: string;

  @Column({ nullable: true, type: 'varchar', name: 'street_number' })
  streetNumber: string;

  @Column({ nullable: true, type: 'varchar', name: 'location_name' })
  locationName: string;

  @Column({ nullable: true, type: 'varchar', name: 'postal_code' })
  postalCode: string;

  @OneToOne(() => Seller, (seller) => seller.address)
  @JoinColumn({ name: 'seller_id' })
  seller: Seller;
}
