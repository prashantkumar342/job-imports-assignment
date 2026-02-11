import { Injectable, NotFoundException } from '@nestjs/common';
import { User, UserDocument } from './schemas/user.schema';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ApiResponse } from 'src/common/utils/apiResponse';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  // ============= get user =============
  async getUser(userId: string) {
    const userObjId = new Types.ObjectId(userId);
    const user = await this.userModel.findById(userObjId).select('-password -__v');
    if (!user) throw new NotFoundException('User not found, try login again');

    return new ApiResponse('User Fetched Successfully', user);
  }
}
