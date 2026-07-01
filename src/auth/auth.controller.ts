import { Controller, Post, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { Request as ExpressRequest } from 'express';
import { User } from '@/users/entities/user.entity';

interface RequestWithUser extends ExpressRequest {
  user: Omit<User, 'password'>;
}

@Controller('auth')
export class AuthController {
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Request() req: RequestWithUser): Omit<User, 'password'> {
    return req.user;
  }
}
