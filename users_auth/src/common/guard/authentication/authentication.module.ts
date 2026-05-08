import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(private jwtService: JwtService) { }
  canActivate(context: ExecutionContext,): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest()
    const token = req.headers.authorization 
    if (!token) {
      throw new UnauthorizedException('you must login first')
    }
    try {
      const user = this.jwtService.verify(token, { secret: process.env.SECRET||"secretKey" })
      req.user=user
    } catch {
      throw new UnauthorizedException("you're not authorized")

    }
    return true;
  }
}