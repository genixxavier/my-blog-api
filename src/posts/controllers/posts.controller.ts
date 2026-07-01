import { Controller, Get, Post, Body, Param, Delete, Put, ParseUUIDPipe, UseGuards, Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { PostsService } from '../services/posts.service';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Post as PostEntity } from '../entities/post.entity';

interface RequestWithUser extends ExpressRequest {
  user: { userId: string; email: string };
}

@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @ApiOperation({ summary: 'Create a new post' })
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({ status: 201, description: 'Post created successfully.', type: PostEntity })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createPostDto: CreatePostDto, @Request() req: RequestWithUser) {
    return this.postsService.create(createPostDto, req.user.userId);
  }

  @ApiOperation({ summary: 'Get all posts' })
  @ApiResponse({ status: 200, description: 'The list of posts', type: [PostEntity] })
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @ApiOperation({ summary: 'Get a post by id' })
  @ApiResponse({ status: 200, description: 'The post details', type: PostEntity })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.postsService.findOne(id);
  }

  @ApiOperation({ summary: 'Update a post by id' })
  @ApiResponse({ status: 200, description: 'Post updated successfully.', type: PostEntity })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @Put(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(id, updatePostDto);
  }

  @ApiOperation({ summary: 'Publish a post by id (generates summary)' })
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({ status: 200, description: 'Post published successfully.', type: PostEntity })
  @ApiResponse({ status: 400, description: 'Bad Request - Post content, title and at least one category are required.' })
  @ApiResponse({ status: 403, description: 'Forbidden - You are not allowed to publish this post.' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @UseGuards(AuthGuard('jwt'))
  @Put(':id/publish')
  publish(@Param('id', ParseUUIDPipe) id: string, @Request() req: RequestWithUser) {
    return this.postsService.publish(id, req.user.userId);
  }

  @ApiOperation({ summary: 'Delete a post by id' })
  @ApiResponse({ status: 200, description: 'Post deleted successfully.', type: PostEntity })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.postsService.remove(id);
  }
}
