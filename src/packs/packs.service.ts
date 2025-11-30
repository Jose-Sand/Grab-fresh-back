import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CompletePaginationDto } from 'src/common/dto/pagination.dto';
import { TableResponse } from 'src/common/types/table.types';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { ConfigService } from '@nestjs/config';
import { CommonService } from 'src/common/common.service';
import { join } from 'path';
import { existsSync } from 'fs';
import { Pack } from './entities/packs.entity';

@Injectable()
export class PacksService {
  constructor(
    @InjectRepository(Pack)
    private packRepository: Repository<Pack>,
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly logger: Logger,
    private readonly configService: ConfigService,
    private readonly commonService: CommonService,
  ) {}
  async create(createPackDto: CreatePackDto) {
    this.logger.info(
      JSON.stringify({
        message: 'Pack created',
        pack: createPackDto,
      }),
    );
    const { restaurantId, ...restCreatePack } = createPackDto;
    const pack = this.packRepository.create({
      ...restCreatePack,
      restaurantHeadquarter: {
        id: restaurantId,
      },
    });
    await this.packRepository.save(pack);
    return pack;
  }

  async findToTable(
    restaurantId: number,
    queryParams: CompletePaginationDto,
  ): Promise<TableResponse> {
    const {
      pageSize = 10,
      currentPage = 1,
      orderBy = 'id',
      orderDirection = '+',
    } = queryParams;
    const user = await this.packRepository.findAndCount({
      withDeleted: false,
      where: [
        {
          restaurantHeadquarter: {
            id: restaurantId,
          },
        },
      ],
      order: {
        [orderBy]: orderDirection === '+' ? 'ASC' : 'DESC',
      },
      take: pageSize,
      skip: (currentPage - 1) * pageSize,
    });
    const aux: TableResponse = {} as TableResponse;
    aux.data = user[0];
    aux.currentPage = currentPage;
    aux.totalItem = user[1];
    aux.sizePerPage = pageSize;
    return aux;
  }

  findAll() {
    return `This action returns all packs`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pack`;
  }

  update(id: number, updatePackDto: UpdatePackDto) {
    this.logger.info(
      JSON.stringify({
        message: 'Pack updated',
        pack: updatePackDto,
      }),
    );
    return `This action updates a #${id} pack`;
  }

  async remove(id: number) {
    await this.packRepository.softDelete(id);
    this.logger.info(
      JSON.stringify({
        message: 'Pack soft deleted',
        packId: id,
      }),
    );
    return `This action removes a #${id} pack`;
  }

  getFile(
    fileName = '',
    restaurantId: number,
    path = join(
      __dirname,
      `../../../uploads/restaurant/${restaurantId}/pack`,
      fileName,
    ),
  ) {
    if (!existsSync(path))
      throw new BadRequestException(`No file : ${fileName} was founded`);

    return path;
  }
}
