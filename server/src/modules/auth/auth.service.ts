import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from '../user/schemas/user.schema';
import { LoginAdminDto } from './dto/auth.dto';
import { ApiResponse } from 'src/common/utils/apiResponse';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  // ============= login admin =============
  async loginAdmin(data: LoginAdminDto) {
    const { email, password } = data;

    const user = await this.userModel.findOne({ email, role: UserRole.ADMIN }).select('+password');

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const payload = {
      sub: user._id,
      role: user.role,
      email: user.email,
    };

    const token = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: '7d',
    });

    return { token, user };
  }

  // ============= logout =============
  logout() {
    return new ApiResponse('Logout successful');
  }
}
