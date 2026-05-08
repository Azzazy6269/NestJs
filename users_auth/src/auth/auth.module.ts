import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/users/entities/user.entity';
import { JwtModule } from '@nestjs/jwt'; // <-- السطر ده مهم

@Module({
  imports:[
    MongooseModule.forFeature([{name:User.name,schema:UserSchema}]),
    JwtModule.register({
      global: true, 
      secret: process.env.SECRET||'secretKey', 
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [AuthService],
  exports:[AuthService]
})
export class AuthModule {}