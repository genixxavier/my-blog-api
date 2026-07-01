import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Post } from './post.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('categories')
export class Category {
  @ApiProperty({
    description: 'The unique identifier of the category',
    example: 'd3b07384-d113-4956-a53a-48243405c93c',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'The name of the category',
    maxLength: 100,
    example: 'Technology',
  })
  @Column({ length: 100, unique: true })
  name: string;

  @ApiPropertyOptional({
    description: 'A brief description of the category',
    example: 'Articles related to software, gadgets, and general tech.',
  })
  @Column({ type: 'text', nullable: true })
  description?: string;

  @ApiPropertyOptional({
    description: 'The URL of the cover image of the category',
    example: 'https://example.com/images/category-cover.jpg',
  })
  @Column({
    type: 'varchar',
    length: 800,
    nullable: true,
    name: 'cover_image',
  })
  coverImage?: string;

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
    description: 'The posts associated with this category',
    type: () => [Post],
  })
  @ManyToMany(() => Post, (post) => post.categories)
  posts: Post[];
}
