import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAddressDto: CreateAddressDto) {
    // Verifica se o usuário existe
    const user = await this.prisma.user.findUnique({
      where: { id: createAddressDto.userId },
    });
    if (!user) {
      throw new NotFoundException(
        `Usuário com ID "${createAddressDto.userId}" não encontrado`,
      );
    }

    // Verifica se o usuário já possui um endereço (relação 1:1)
    const existingAddress = await this.prisma.address.findUnique({
      where: { userId: createAddressDto.userId },
    });
    if (existingAddress) {
      throw new ConflictException(
        `Usuário com ID "${createAddressDto.userId}" já possui um endereço cadastrado`,
      );
    }

    return this.prisma.address.create({
      data: createAddressDto,
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async findAll() {
    return this.prisma.address.findMany({
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async findOne(id: string) {
    const address = await this.prisma.address.findUnique({
      where: { id },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    if (!address) {
      throw new NotFoundException(`Endereço com ID "${id}" não encontrado`);
    }

    return address;
  }

  async update(id: string, updateAddressDto: UpdateAddressDto) {
    await this.findOne(id);

    // Se estiver trocando o userId, verifica se o novo usuário já tem endereço
    if (updateAddressDto.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: updateAddressDto.userId },
      });
      if (!user) {
        throw new NotFoundException(
          `Usuário com ID "${updateAddressDto.userId}" não encontrado`,
        );
      }

      const existingAddress = await this.prisma.address.findUnique({
        where: { userId: updateAddressDto.userId },
      });
      if (existingAddress && existingAddress.id !== id) {
        throw new ConflictException(
          `Usuário com ID "${updateAddressDto.userId}" já possui um endereço`,
        );
      }
    }

    return this.prisma.address.update({
      where: { id },
      data: updateAddressDto,
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.address.delete({ where: { id } });

    return { message: `Endereço com ID "${id}" removido com sucesso` };
  }
}
