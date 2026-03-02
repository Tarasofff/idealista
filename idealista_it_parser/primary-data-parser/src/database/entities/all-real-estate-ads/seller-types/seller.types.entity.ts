import { Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Column, Index, OneToMany } from 'typeorm';
import { Seller } from '..';
import { SellerTypesEntity } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';

@Entity('seller_types', { schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS })
export class SellerTypes implements SellerTypesEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', comment: 'seller type' })
  type: string;

  @OneToMany(() => Seller, (seller) => seller.type)
  sellers: Seller[];
}
