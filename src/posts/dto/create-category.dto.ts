import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({
    description: 'The name of the category',
    maxLength: 100,
    example: 'Technology',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    description: 'A brief description of the category',
    example: 'Articles related to software, gadgets, and general tech.',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
