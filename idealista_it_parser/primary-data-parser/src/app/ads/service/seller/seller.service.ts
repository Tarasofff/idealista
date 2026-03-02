import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seller, SellerContacts, SellerTypes } from 'src/database/entities';
import { Repository } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { defaultSellerContactValue, DefaultSellerProps, DefaultSellerTypes } from '../../constants';

@Injectable()
export class SellerService {
  constructor(
    @InjectRepository(Seller, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerRepository: Repository<Seller>,
    @InjectRepository(SellerTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerTypesRepository: Repository<SellerTypes>,
    @InjectRepository(SellerContacts, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerContactsRepository: Repository<SellerContacts>,
  ) {}

  private async findOrSaveSellerType(type: string) {
    const existType = await this.sellerTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.sellerTypesRepository.save({ type });
  }

  async findOrSaveContact(seller: Seller, name: string, phone?: string) {
    const existContact = await this.sellerContactsRepository.findOne({
      where: {
        seller: { id: seller.id },
        name: name || defaultSellerContactValue,
        phone: phone || defaultSellerContactValue,
      },
      relations: { seller: true },
    });

    if (existContact) return existContact;

    return this.sellerContactsRepository.save({
      seller,
      name,
      phone,
    });
  }

  async findOrSaveSeller(micrositeShortName: string, commercialName: string, userType: string) {
    const existSeller = await this.sellerRepository.findOne({
      where: { code: micrositeShortName || DefaultSellerProps.CODE },
      relations: { type: true },
    });

    if (!existSeller) {
      const type = await this.findOrSaveSellerType(userType || DefaultSellerTypes.PRIVATE);
      return this.sellerRepository.save({
        code: micrositeShortName || DefaultSellerProps.CODE,
        type,
        commercialName,
      });
    }

    if (existSeller.commercialName !== commercialName) {
      await this.sellerRepository.save({ id: existSeller.id, commercialName });
    }

    if (existSeller.type.type !== userType) {
      const type = await this.findOrSaveSellerType(userType || DefaultSellerTypes.PRIVATE);
      await this.sellerRepository.save({ id: existSeller.id, type });
    }

    return this.sellerRepository.findOne({
      where: { id: existSeller.id },
    });
  }
}
