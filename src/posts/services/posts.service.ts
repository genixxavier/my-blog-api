import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { User } from '../../users/entities/user.entity';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  async create(dto: CreatePostDto): Promise<Post> {
    const post = this.postsRepository.create({
      title: dto.title,
      content: dto.content,
      isDraft: dto.isDraft ?? true,
      published: dto.published ?? false,
      coverImageUrl: dto.coverImageUrl,
      author: { id: dto.userId },
      categories: dto.categoryIds?.map((id) => ({ id })) || [],
    });

    return this.postsRepository.save(post);
  }

  findAll(): Promise<Post[]> {
    return this.postsRepository.find({
      relations: { author: true, categories: true },
    });
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: { author: true, categories: true },
    });
    if (!post) throw new NotFoundException(`Post with ID "${id}" not found`);
    return post;
  }

  async update(id: string, dto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);

    if (dto.userId) {
      post.author = { id: dto.userId } as User;
    }

    this.postsRepository.merge(post, dto);

    return this.postsRepository.save(post);
  }

  async remove(id: string): Promise<Post> {
    const post = await this.findOne(id);
    return this.postsRepository.remove(post);
  }
}
