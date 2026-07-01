import { Exclude } from 'class-transformer';
import { Column, CreateDateColumn, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Profile } from './profile.entity';
import { Post } from '@/posts/entities/post.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('users')
export class User {
  @ApiProperty({
    description: 'The unique identifier of the user',
    example: 'd9b07384-d113-4956-a53a-48243405c93c',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'The name of the user',
    maxLength: 100,
    example: 'John Doe',
  })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'The email address of the user',
    maxLength: 150,
    example: 'john.doe@example.com',
  })
  @Column({ unique: true, length: 150 })
  email: string;

  @Exclude()
  @Column()
  password: string;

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

  @ApiPropertyOptional({
    description: 'The profile of the user',
    type: () => Profile,
  })
  @OneToOne(() => Profile, (profile) => profile.user, { cascade: true, eager: false })
  profile: Profile;

  @ApiPropertyOptional({
    description: 'The posts created by this user',
    type: () => [Post],
  })
  @OneToMany(() => Post, (post) => post.author)
  posts: Post[];
}
