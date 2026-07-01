import { Controller, Post, Get, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AuthService } from './auth.service';
import { Request as ExpressRequest } from 'express';
import { User } from '@/users/entities/user.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto';

interface RequestWithUser extends ExpressRequest {
  user: Omit<User, 'password'>;
}

interface RequestWithJwtUser extends ExpressRequest {
  user: { userId: string; email: string };
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log in user and return JWT access token' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'Successfully authenticated. Returns user information and JWT access token.' })
  @ApiResponse({ status: 401, description: 'Invalid credentials.' })
  login(@Request() req: RequestWithUser): { user: Omit<User, 'password'>; access_token: string } {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get current user profile info from JWT' })
  @ApiResponse({ status: 200, description: 'Returns user basic info.' })
  @ApiResponse({ status: 401, description: 'Unauthorized / Missing token.' })
  getProfile(@Request() req: RequestWithJwtUser): { userId: string; email: string } {
    return req.user;
  }
}
