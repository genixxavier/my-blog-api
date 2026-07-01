import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('profiles')
export class Profile {
  @ApiProperty({
    description: 'The unique identifier of the profile',
    example: 'e3b07384-d113-4956-a53a-48243405c93c',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiPropertyOptional({
    description: 'The first name of the user',
    maxLength: 100,
    example: 'John',
  })
  @Column({ nullable: true, type: 'varchar', length: 100, name: 'first_name' })
  firstName: string;

  @ApiPropertyOptional({
    description: 'The last name of the user',
    maxLength: 100,
    example: 'Doe',
  })
  @Column({ nullable: true, type: 'varchar', length: 100, name: 'last_name' })
  lastName: string;

  @ApiPropertyOptional({
    description: 'A short biography of the user',
    example: 'Developer, designer, and writer.',
  })
  @Column({ nullable: true, type: 'text' })
  bio: string;

  @ApiPropertyOptional({
    description: "The URL of the user's avatar image",
    example: 'https://example.com/avatar.jpg',
  })
  @Column({ nullable: true, type: 'varchar', name: 'avatar_url' })
  avatarUrl: string;

  @ApiPropertyOptional({
    description: 'The phone number of the user',
    maxLength: 20,
    example: '+15551234567',
  })
  @Column({ nullable: true, type: 'varchar', length: 20 })
  phone: string;

  @ApiPropertyOptional({
    description: 'The birth date of the user',
    example: '1990-01-01',
  })
  @Column({ nullable: true, type: 'date', name: 'birth_date' })
  birthDate: Date;

  @ApiPropertyOptional({
    description: 'The geographic location of the user',
    maxLength: 100,
    example: 'New York, NY',
  })
  @Column({ nullable: true, type: 'varchar', length: 100 })
  location: string;

  @ApiPropertyOptional({
    description: 'The website of the user',
    maxLength: 255,
    example: 'https://johndoe.com',
  })
  @Column({ nullable: true, type: 'varchar', length: 255 })
  website: string;

  @ApiProperty({
    description: 'The creation timestamp',
    example: '2026-07-01T12:00:00Z',
  })
  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
  createdAt: Date;

  @ApiProperty({
    description: 'The last update timestamp',
    example: '2026-07-01T12:00:00Z',
  })
  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at' })
  updatedAt: Date;

  @ApiProperty({
    description: 'The user belonging to this profile',
    type: () => User,
  })
  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
