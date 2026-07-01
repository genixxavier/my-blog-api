import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, MaxLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({
    description: 'The title of the post',
    maxLength: 150,
    example: 'Introduction to NestJS',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({
    description: 'The content/body of the post',
    example: 'NestJS is a progressive Node.js framework for building efficient, reliable and scalable server-side applications.',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the post is in draft state',
    default: true,
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  isDraft?: boolean;

  @ApiPropertyOptional({
    description: 'Indicates whether the post is published',
    default: false,
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  published?: boolean;

  @ApiPropertyOptional({
    description: 'The URL of the cover image of the post',
    example: 'https://example.com/cover.jpg',
  })
  @IsUrl()
  @IsOptional()
  coverImageUrl?: string;

  @ApiPropertyOptional({
    description: 'List of category IDs to associate with this post',
    type: [String],
    example: ['d3b07384-d113-4956-a53a-48243405c93c'],
  })
  @IsArray()
  @IsOptional()
  @IsUUID('all', { each: true })
  categoryIds?: string[];
}
