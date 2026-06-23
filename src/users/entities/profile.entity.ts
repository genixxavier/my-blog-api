import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true, type: 'varchar', length: 100, name: 'first_name' })
  firstName: string;

  @Column({ nullable: true, type: 'varchar', length: 100, name: 'last_name' })
  lastName: string;

  @Column({ nullable: true, type: 'text' })
  bio: string;

  @Column({ nullable: true, type: 'varchar', name: 'avatar_url' })
  avatarUrl: string;

  @Column({ nullable: true, type: 'varchar', length: 20 })
  phone: string;

  @Column({ nullable: true, type: 'date', name: 'birth_date' })
  birthDate: Date;

  @Column({ nullable: true, type: 'varchar', length: 100 })
  location: string;

  @Column({ nullable: true, type: 'varchar', length: 255 })
  website: string;

  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
