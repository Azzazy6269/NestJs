import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {

    constructor(@InjectModel(User.name) private userModel: Model<User>,
        private jwtService: JwtService
    ) { }
    async login({ email, password }) {
        if (!email || !password) {
            throw new BadRequestException('you must provide email and password')
        }

        let user = await this.userModel.findOne({ email })
        if (!user) {
            throw new UnauthorizedException('invalid email or password')
        }

        let isValid = await bcrypt.compare(password, user.password)
        if (!isValid) {
            throw new UnauthorizedException('invalid email or password')

        }
        const token = this.jwtService.sign({ id: user._id })

        return { token }
    }
}