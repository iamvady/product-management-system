import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/shared/services/prisma.service'
import { RegisterDto } from './dto/register.dto'
import { compare, hash } from 'bcrypt'
import { LoginDto } from './dto/login.dto'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async loginUser(data: LoginDto) {
    const { email, password } = data

    const user = await this.prismaService.user.findUnique({
      where: {
        email
      }
    })
    
    if (!user) {
      throw new NotFoundException('User not found')
    }

    const userCredentials = await this.prismaService.userCredentials.findUnique({
      where: {
        userId: user.id
      }
    })

    if (!userCredentials) {
      throw new NotFoundException('User credentials not found')
    }
    const isPasswordValid = await compare(password, userCredentials.password)

    if (!isPasswordValid) {
      throw new ForbiddenException('Invalid password')
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token: await this.generateToken(user.id)
    }
  }

  async registerUser(data: RegisterDto) {
    const { name, email, password } = data

    const existingUser = await this.prismaService.user.findUnique({
      where: {
        email
      }
    })

    if (existingUser) {
      throw new ForbiddenException('User already exists')
    }

    const hashedPassword = await hash(password, 10)

    const user = await this.prismaService.user.create({
      data: {
        email,
        name
      }
    })

    await this.prismaService.userCredentials.create({
      data: {
        userId: user.id,
        password: hashedPassword
      }
    })

    return user
  }

  async generateToken(userId: string) {
    const payload = { userId }

    const token = await this.jwtService.signAsync(payload, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
      secret: process.env.ACCESS_TOKEN_SECRET
    })

    return token
  }
}
