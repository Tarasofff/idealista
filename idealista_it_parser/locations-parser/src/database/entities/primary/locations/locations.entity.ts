import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, Index } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';

@Entity('locations', { schema: DatabaseConnectionNames.PRIMARY })
export class Locations extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar', name: 'location_code' })
  locationCode: string;

  @Column({ nullable: false, type: 'varchar', name: 'country_code' })
  countryCode: string;

  @Column({ nullable: false, type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;
}
