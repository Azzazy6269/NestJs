import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {Model} from "mongoose";
import {User} from "./entities/user.entity"
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto):Promise<CreateUserDto> {
    const salt =await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const createdUser = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
    });
    return createdUser.save();
  }

  async findAll():Promise<CreateUserDto[]> {
    const users = await this.userModel.find().exec();
    return users;
  }

  async findOne(id: string) : Promise<CreateUserDto | null>{
    const user = await this.userModel.findById(id);
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<CreateUserDto | null> {
    const updatedUser = await this.userModel.findByIdAndUpdate(id,updateUserDto,{"new":true});
    return updatedUser;
  }

  async remove(id: string) {
    const deletedUser =  await this.userModel.findByIdAndDelete(id);
    return deletedUser;
  }
}
