import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToOne,
  OneToMany,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { SellerAddress, SellerContacts, SellerDetails, SellerTypes } from '..';
import { SellerEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('seller', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class Seller implements SellerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({
    nullable: true,
    type: 'varchar',
    name: 'commercial_name',
    comment: 'seller commercial name',
  })
  commercialName: string;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'unique identifier of the seller on the site' })
  code: string;

  @Column({ nullable: false, type: 'boolean', default: false, comment: 'is the secondary data updated' })
  updated: boolean;

  @OneToMany(() => SellerContacts, (contacts) => contacts.seller)
  contacts: SellerContacts[];

  @OneToOne(() => SellerAddress, (address) => address.seller, { cascade: true })
  address: SellerAddress;

  @OneToOne(() => SellerDetails, (details) => details.seller, { cascade: true })
  details: SellerDetails;

  @ManyToOne(() => SellerTypes, (type) => type.sellers)
  @JoinColumn({ name: 'seller_type_id' })
  type: SellerTypes;
}
