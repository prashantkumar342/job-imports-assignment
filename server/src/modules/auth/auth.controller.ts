import { Body, Controller, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { ApiResponse } from 'src/common/utils/apiResponse';
import { LoginAdminDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('admin/login')
  async loginAdmin(@Body() body: LoginAdminDto, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.authService.loginAdmin(body);

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return new ApiResponse('Login successful', user);
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('auth_token', {
      httpOnly: true,
      secure: false, // true in production
      sameSite: 'lax',
    });

    return this.authService.logout();
  }
}
