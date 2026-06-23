import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';

/**
 * Códigos de error de PostgreSQL que queremos manejar explícitamente.
 * Referencia: https://www.postgresql.org/docs/current/errcodes-appendix.html
 */
const PG_ERROR_CODES = {
  UNIQUE_VIOLATION: '23505',
  FOREIGN_KEY_VIOLATION: '23503',
  NOT_NULL_VIOLATION: '23502',
  CHECK_VIOLATION: '23514',
} as const;

/**
 * Filtro global que captura todas las excepciones no manejadas y las transforma
 * en respuestas HTTP consistentes y descriptivas para el cliente.
 *
 * - HttpException → usa el statusCode y message que NestJS ya trae.
 * - QueryFailedError (TypeORM/Postgres) → mapea códigos PG a 409/400.
 * - Cualquier otro error → 500 con mensaje genérico.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, message } = this.resolveException(exception);

    // Siempre logueamos el error interno real para debugging
    this.logger.error(`[${request.method}] ${request.url} → ${status}`, exception instanceof Error ? exception.stack : String(exception));

    response.status(status).json({
      statusCode: status,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private resolveException(exception: unknown): {
    status: number;
    message: string;
  } {
    // 1. Excepciones HTTP de NestJS (NotFoundException, ConflictException, etc.)
    if (exception instanceof HttpException) {
      const responseBody = exception.getResponse();
      const message = typeof responseBody === 'string' ? responseBody : ((responseBody as { message?: string }).message ?? exception.message);
      return { status: exception.getStatus(), message };
    }

    // 2. Errores de base de datos de TypeORM/PostgreSQL
    if (exception instanceof QueryFailedError) {
      return this.resolveQueryFailedError(exception);
    }

    // 3. Cualquier otro error inesperado → 500
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Ha ocurrido un error inesperado en el servidor',
    };
  }

  private resolveQueryFailedError(exception: QueryFailedError): {
    status: number;
    message: string;
  } {
    // El driver de Postgres expone el código en `driverError.code`
    const pgCode = (exception as QueryFailedError & { driverError?: { code?: string } }).driverError?.code;

    switch (pgCode) {
      case PG_ERROR_CODES.UNIQUE_VIOLATION:
        return {
          status: HttpStatus.CONFLICT,
          message: 'Ya existe un registro con ese valor. Por favor verifica los datos e intenta de nuevo.',
        };
      case PG_ERROR_CODES.FOREIGN_KEY_VIOLATION:
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'El recurso referenciado no existe. Verifica que los IDs proporcionados sean válidos.',
        };
      case PG_ERROR_CODES.NOT_NULL_VIOLATION:
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Faltan campos obligatorios en la solicitud.',
        };
      case PG_ERROR_CODES.CHECK_VIOLATION:
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Uno o más valores no cumplen las restricciones de la base de datos.',
        };
      default:
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Error al procesar la operación en la base de datos.',
        };
    }
  }
}
