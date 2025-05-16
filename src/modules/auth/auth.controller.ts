import { Body, Controller, Post } from '@nestjs/common'
import { AuthService } from './auth.service'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import { Public } from 'src/shared/decorators/public.decorator'
import { LoginResponseDto, RegisterResponseDto } from './dto/auth-response.dto'

@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Public()
  @ApiResponse({
    status: 201,
    description: 'User registered successfully',
    type: RegisterResponseDto
  })
  async register(@Body() data: RegisterDto) {
    return await this.authService.registerUser(data)
  }

  @Post('login')
  @Public()
  @ApiResponse({
    status: 200,
    description: 'User logged in successfully',
    type: LoginResponseDto
  })
  async login(@Body() data: LoginDto) {
    return await this.authService.loginUser(data)
  }
}
