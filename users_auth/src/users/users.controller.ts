import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CustomUuidPipe } from '../common/pipes/custom-uuid/custom-uuid.module';
import { AuthService } from 'src/auth/auth.service';
import { AuthenticationGuard } from '../common/guard/authentication/authentication.module';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService, private readonly authService: AuthService) {}

  @Post()
  async create(@Body() body: CreateUserDto):Promise<CreateUserDto> {
    return this.usersService.create(body);
  }

  @Get()
  @UseGuards(AuthenticationGuard)
  async findAll():Promise<CreateUserDto[]> {
    return await this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<CreateUserDto | null>{
    return await this.usersService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<CreateUserDto | null> {
    return await this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.usersService.remove(id);
  }

  @Post('/login')
    async login(@Body() body) {
        return await this.authService.login(body)
    }
}
