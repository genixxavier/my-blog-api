import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateProfileDto {
  @ApiPropertyOptional({
    description: 'The first name of the user',
    maxLength: 100,
    example: 'John',
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({
    description: 'The last name of the user',
    maxLength: 100,
    example: 'Doe',
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  lastName?: string;

  @ApiPropertyOptional({
    description: 'A short biography of the user',
    example: 'Software engineer and technology enthusiast.',
  })
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiPropertyOptional({
    description: "The URL of the user's avatar image",
    example: 'https://example.com/avatar.jpg',
  })
  @IsUrl()
  @IsOptional()
  avatarUrl?: string;

  @ApiPropertyOptional({
    description: 'The phone number of the user',
    maxLength: 20,
    example: '+15551234567',
  })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({
    description: 'The birthdate of the user',
    example: '1990-01-01',
  })
  @IsDateString()
  @IsOptional()
  birthDate?: string;

  @ApiPropertyOptional({
    description: 'The geographic location of the user',
    maxLength: 100,
    example: 'San Francisco, CA',
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  location?: string;

  @ApiPropertyOptional({
    description: 'The personal website URL of the user',
    maxLength: 255,
    example: 'https://johndoe.dev',
  })
  @IsUrl()
  @IsOptional()
  @MaxLength(255)
  website?: string;
}
