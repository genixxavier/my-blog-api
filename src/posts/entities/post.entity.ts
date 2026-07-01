import { User } from '@/users/entities/user.entity';
import { Category } from './category.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150 })
  title: string;

  @Column('text')
  content: string;

  @Column({ type: 'boolean', default: true, name: 'is_draft' })
  isDraft: boolean;

  @Column({ type: 'varchar', length: 800, nullable: true })
  coverImageUrl?: string;

  @Column({ type: 'text', nullable: true })
  summary?: string;

  @Column({ default: false })
  published: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.posts, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  author: User;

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
