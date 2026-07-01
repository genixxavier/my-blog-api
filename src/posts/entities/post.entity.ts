import { User } from '@/users/entities/user.entity';
import { Category } from './category.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('posts')
export class Post {
  @ApiProperty({
    description: 'The unique identifier of the post',
    example: 'a4b73b22-83b3-466d-b873-ea107c3905c1',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'The title of the post',
    maxLength: 150,
    example: 'NestJS Tips and Tricks',
  })
  @Column({ length: 150 })
  title: string;

  @ApiProperty({
    description: 'The content/body of the post',
    example: 'Here are some advanced tips for structuring NestJS applications...',
  })
  @Column('text')
  content: string;

  @ApiProperty({
    description: 'Indicates whether the post is in draft state',
    default: true,
    example: true,
  })
  @Column({ type: 'boolean', default: true, name: 'is_draft' })
  isDraft: boolean;

  @ApiPropertyOptional({
    description: 'The URL of the cover image of the post',
    example: 'https://example.com/images/post-cover.jpg',
  })
  @Column({ type: 'varchar', length: 800, nullable: true })
  coverImageUrl?: string;

  @ApiPropertyOptional({
    description: 'An AI-generated summary of the post',
    example: 'This post discusses advanced practices for architecting NestJS projects...',
  })
  @Column({ type: 'text', nullable: true })
  summary?: string;

  @ApiProperty({
    description: 'Indicates whether the post is published',
    default: false,
    example: false,
  })
  @Column({ default: false })
  published: boolean;

  @ApiProperty({
    description: 'The creation timestamp',
    example: '2026-07-01T12:00:00Z',
  })
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @ApiProperty({
    description: 'The last update timestamp',
    example: '2026-07-01T12:00:00Z',
  })
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;

  @ApiProperty({
    description: 'The author of the post',
    type: () => User,
  })
  @ManyToOne(() => User, (user) => user.posts, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  author: User;

  @ApiProperty({
    description: 'The categories associated with the post',
    type: () => [Category],
  })
  @ManyToMany(() => Category, (category) => category.posts, { cascade: true })
  @JoinTable({
    name: 'posts_categories',
    joinColumn: {
      name: 'post_id', // nombre de la columna FK hacia Post
      referencedColumnName: 'id', // qué columna de Post referencia
    },
    inverseJoinColumn: {
      name: 'category_id', // nombre de la columna FK hacia Category
      referencedColumnName: 'id', // qué columna de Category referencia
    },
  })
  categories: Category[];
}
