import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthenticationGuard } from './common/guard/authentication/authentication.module';
import { CustomUuidPipe } from './common/pipes/custom-uuid/custom-uuid.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/my_nest_project'), 
    AuthModule
  ], 
  controllers: [AppController],
  providers: [
    AppService,
    AuthenticationGuard, 
    CustomUuidPipe     
  ],
})
export class AppModule {}