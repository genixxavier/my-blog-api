import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Profile } from './entities/profile.entity';
import { Post } from '../posts/entities/post.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Profile)
    private readonly profilesRepository: Repository<Profile>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { profile: true },
    });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Se crea un perfil vacío automáticamente al registrar el usuario.
    // Gracias a cascade: true en la relación OneToOne de User,
    // TypeORM persistirá ambas entidades en una sola llamada a save().
    // Usamos el `name` del DTO como valor inicial del `firstName` del perfil.
    const profile = this.profilesRepository.create({ firstName: dto.name });

    const user = this.usersRepository.create({
      ...dto,
      password: hashedPassword,
      profile,
    });

    return this.usersRepository.save(user);
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { profile: true },
    });
    if (!user) throw new NotFoundException(`User with ID "${id}" not found`);

    const { profile, password, ...rest } = dto;

    if (password) {
      rest['password'] = await bcrypt.hash(password, 10);
    }

    this.usersRepository.merge(user, rest);

    if (profile && user.profile) {
      this.profilesRepository.merge(user.profile, profile);
    }

    return this.usersRepository.save(user);
  }

  async delete(id: string): Promise<User> {
    const user = await this.findById(id);
    return this.usersRepository.remove(user);
  }

  async findProfileByUserId(id: string): Promise<Profile> {
    const profile = await this.profilesRepository.findOneBy({ user: { id } });
    if (!profile) {
      throw new NotFoundException(`Profile for user with ID "${id}" not found`);
    }
    return profile;
  }

  async findPostsByUserId(id: string): Promise<Post[]> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { posts: { categories: true } },
    });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user.posts;
  }
}
