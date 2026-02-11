import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ConfigService } from '@nestjs/config';
import mongoose from 'mongoose';
import { User, UserRole, UserSchema } from '../modules/user/schemas/user.schema';

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const config = app.get(ConfigService);

  const mongoUri = config.get<string>('MONGODB_URI');
  const name = config.get<string>('ADMIN_NAME');
  const email = config.get<string>('ADMIN_EMAIL');
  const password = config.get<string>('ADMIN_PASSWORD');

  if (!mongoUri) {
    console.log('Missing MONGO_URI');
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  console.log('DB connected');

  const UserModel = mongoose.model(User.name, UserSchema);

  if (!name || !email || !password) {
    console.log('Missing ADMIN env values');
    process.exit(1);
  }

  const exists = await UserModel.findOne({ email });

  if (exists) {
    console.log('Admin already exists');
    process.exit(0);
  }

  await UserModel.create({
    name,
    email,
    password,
    role: UserRole.ADMIN,
  });

  console.log('Admin created successfully');
  process.exit(0);
}

run().catch((err) => {
  console.error('Seeder error:', err);
  process.exit(1);
});
