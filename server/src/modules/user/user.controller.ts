import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthAdminGuard } from 'src/common/guards/AuthAdmin.guard';
import type { RequestWithUser } from 'src/common/guards/AuthAdmin.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // ============= get user =============
  @UseGuards(AuthAdminGuard)
  @Post('get-user')
  async getUser(@Req() req: RequestWithUser) {
    const decodedUser = req.user!;
    return await this.userService.getUser(decodedUser.sub);
  }
}
