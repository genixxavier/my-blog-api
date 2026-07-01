/**
 * data-source.ts
 *
 * Este archivo es usado EXCLUSIVAMENTE por el CLI de TypeORM para:
 *   - Generar migraciones
 *   - Ejecutar/revertir migraciones
 *
 * NO forma parte del ciclo de vida de NestJS. Lee las variables de entorno
 * directamente desde el archivo .env usando dotenv, ya que no hay inyección
 * de dependencias disponible aquí.
 */
import 'dotenv/config';
import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Para el CLI: apunta a los archivos .ts fuente
  entities: ['src/**/*.entity.ts'],

  // Las migraciones se guardan en esta carpeta
  migrations: ['src/database/migrations/*.ts'],

  // Nunca sincronizar automáticamente; las migraciones controlan el schema
  synchronize: false,

  // Logs de SQL en desarrollo (opcional)
  logging: process.env.NODE_ENV !== 'production',
});
