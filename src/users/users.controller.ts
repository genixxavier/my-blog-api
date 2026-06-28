import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Profile } from './entities/profile.entity';
import { Post as PostEntity } from '../posts/entities/post.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return this.usersService.findById(id);
  }

  @Post()
  create(@Body() body: CreateUserDto): Promise<User> {
    return this.usersService.create(body);
  }

  @Put(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() body: UpdateUserDto): Promise<User> {
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return this.usersService.delete(id);
  }

  @Get(':id/profile')
  findProfileByUserId(@Param('id', ParseUUIDPipe) id: string): Promise<Profile> {
    return this.usersService.findProfileByUserId(id);
  }

  @Get(':id/posts')
  findPostsByUserId(@Param('id', ParseUUIDPipe) id: string): Promise<PostEntity[]> {
    return this.usersService.findPostsByUserId(id);
  }
}
