import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProfileDto: CreateProfileDto) {
    const existing = await this.prisma.profile.findUnique({
      where: { name: createProfileDto.name },
    });

    if (existing) {
      throw new ConflictException(
        `Perfil com nome "${createProfileDto.name}" já existe`,
      );
    }

    return this.prisma.profile.create({
      data: createProfileDto,
    });
  }

  async findAll() {
    return this.prisma.profile.findMany({
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { id },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException(`Perfil com ID "${id}" não encontrado`);
    }

    return profile;
  }

  async update(id: string, updateProfileDto: UpdateProfileDto) {
    await this.findOne(id);

    if (updateProfileDto.name) {
      const existing = await this.prisma.profile.findUnique({
        where: { name: updateProfileDto.name },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(
          `Perfil com nome "${updateProfileDto.name}" já existe`,
        );
      }
    }

    return this.prisma.profile.update({
      where: { id },
      data: updateProfileDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.profile.delete({
      where: { id },
    });
  }
}
