import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { OpenaiService } from '@/ai/services/openai.service';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    private readonly openaiService: OpenaiService,
  ) {}

  async create(dto: CreatePostDto, userId: string): Promise<Post> {
    const post = this.postsRepository.create({
      title: dto.title,
      content: dto.content,
      isDraft: dto.isDraft ?? true,
      published: dto.published ?? false,
      coverImageUrl: dto.coverImageUrl,
      author: { id: userId },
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

    this.postsRepository.merge(post, dto);

    return this.postsRepository.save(post);
  }

  async remove(id: string): Promise<Post> {
    const post = await this.findOne(id);
    return this.postsRepository.remove(post);
  }

  async publish(id: string, userId: string): Promise<Post> {
    const post = await this.findOne(id);
    if (post.author.id !== userId) {
      throw new ForbiddenException('You are not allowed to publish this post');
    }
    if (!post.content || !post.title || post.categories.length === 0) {
      throw new BadRequestException('Post content, title and at least one category are required');
    }
    const summary = await this.openaiService.generateSummary(post.content);
    const image = await this.openaiService.generateImage(summary);
    const changes = this.postsRepository.merge(post, {
      isDraft: false,
      published: true,
      summary,
      coverImageUrl: image,
    });
    const updatedPost = await this.postsRepository.save(changes);
    return this.findOne(updatedPost.id);
  }
}
