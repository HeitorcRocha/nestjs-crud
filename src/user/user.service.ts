import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    // Verifica se email já existe
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });
    if (existingUser) {
      throw new ConflictException(
        `Usuário com email "${createUserDto.email}" já existe`,
      );
    }

    // Verifica se o perfil existe
    const profile = await this.prisma.profile.findUnique({
      where: { id: createUserDto.profileId },
    });
    if (!profile) {
      throw new NotFoundException(
        `Perfil com ID "${createUserDto.profileId}" não encontrado`,
      );
    }

    const user = await this.prisma.user.create({
      data: createUserDto,
      include: {
        profile: true,
        address: true,
      },
    });

    // Remove a senha da resposta
    const { password, ...result } = user;
    return result;
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        profile: true,
        address: true,
      },
    });

    // Remove a senha de todos os usuários
    return users.map(({ password, ...user }) => user);
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        address: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado`);
    }

    const { password, ...result } = user;
    return result;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    // Verifica se o novo email já está em uso por outro usuário
    if (updateUserDto.email) {
      const existing = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(
          `Email "${updateUserDto.email}" já está em uso`,
        );
      }
    }

    // Verifica se o novo perfil existe
    if (updateUserDto.profileId) {
      const profile = await this.prisma.profile.findUnique({
        where: { id: updateUserDto.profileId },
      });
      if (!profile) {
        throw new NotFoundException(
          `Perfil com ID "${updateUserDto.profileId}" não encontrado`,
        );
      }
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
      include: {
        profile: true,
        address: true,
      },
    });

    const { password, ...result } = user;
    return result;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.user.delete({
      where: { id },
    });

    return { message: `Usuário com ID "${id}" removido com sucesso` };
  }
}
