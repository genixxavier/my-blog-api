import { Controller, Post, Get, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AuthService } from './auth.service';
import { Request as ExpressRequest } from 'express';
import { User } from '@/users/entities/user.entity';

interface RequestWithUser extends ExpressRequest {
  user: Omit<User, 'password'>;
}

interface RequestWithJwtUser extends ExpressRequest {
  user: { userId: string; email: string };
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Request() req: RequestWithUser): { user: Omit<User, 'password'>; access_token: string } {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: RequestWithJwtUser): { userId: string; email: string } {
    return req.user;
  }
}
