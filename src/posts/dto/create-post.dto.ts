import { IsArray, IsBoolean, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, MaxLength } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsBoolean()
  @IsOptional()
  isDraft?: boolean;

  @IsBoolean()
  @IsOptional()
  published?: boolean;

  @IsUrl()
  @IsOptional()
  coverImageUrl?: string;

  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @IsArray()
  @IsOptional()
  @IsUUID('all', { each: true })
  categoryIds?: string[];
}
