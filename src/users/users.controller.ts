import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Profile } from './entities/profile.entity';
import { Post as PostEntity } from '@/posts/entities/post.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'The list of users', type: [User] })
  @Get()
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @ApiOperation({ summary: 'Get a user by id' })
  @ApiResponse({ status: 200, description: 'The user details', type: User })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return this.usersService.findById(id);
  }

  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully.', type: User })
  @ApiResponse({ status: 400, description: 'Bad Request - Email already exists or input data is invalid.' })
  @Post()
  create(@Body() body: CreateUserDto): Promise<User> {
    return this.usersService.create(body);
  }

  @ApiOperation({ summary: 'Update a user by id' })
  @ApiResponse({ status: 200, description: 'User updated successfully.', type: User })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Put(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() body: UpdateUserDto): Promise<User> {
    return this.usersService.update(id, body);
  }

  @ApiOperation({ summary: 'Delete a user by id' })
  @ApiResponse({ status: 200, description: 'User deleted successfully.', type: User })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<User> {
    return this.usersService.delete(id);
  }

  @ApiOperation({ summary: 'Get user profile by user id' })
  @ApiResponse({ status: 200, description: 'The user profile', type: Profile })
  @ApiResponse({ status: 404, description: 'User or profile not found' })
  @Get(':id/profile')
  findProfileByUserId(@Param('id', ParseUUIDPipe) id: string): Promise<Profile> {
    return this.usersService.findProfileByUserId(id);
  }

  @ApiOperation({ summary: 'Get all posts by user id' })
  @ApiResponse({ status: 200, description: 'The user posts', type: [PostEntity] })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Get(':id/posts')
  findPostsByUserId(@Param('id', ParseUUIDPipe) id: string): Promise<PostEntity[]> {
    return this.usersService.findPostsByUserId(id);
  }
}
