import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { JsonWebTokenError, JwtService, TokenExpiredError } from '@nestjs/jwt'
import { Request } from 'express'
import { PUBLIC_KEY } from 'src/shared/constants/auth.constant'

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService
  ) {}
  async canActivate(context: ExecutionContext): Promise<any> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, [context.getHandler(), context.getClass()])

    if (isPublic) {
      return true
    }

    const request = context.switchToHttp().getRequest()
    const accessToken = this.extractAccessTokenFromHeader(request)

    try {
      const user = await this.jwtService.verifyAsync(accessToken, {
        secret: process.env.ACCESS_TOKEN_SECRET,
        ignoreExpiration: false
      })

      request.user = user
    } catch (error: unknown) {
      if (error instanceof JsonWebTokenError) {
        throw new ForbiddenException('Invalid token')
      } else if (error instanceof TokenExpiredError) {
        throw new ForbiddenException('Token expired')
      }
    }

    return true
  }

  private extractAccessTokenFromHeader(request: Request) {
    const accessToken = request.headers.authorization?.split(' ')[1]

    if (!accessToken) {
      throw new UnauthorizedException('Access token is required')
    }

    return accessToken
  }
}
