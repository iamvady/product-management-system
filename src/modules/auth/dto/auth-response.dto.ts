import { ApiProperty } from '@nestjs/swagger'

export class RegisterResponseDto {
  @ApiProperty({ type: String })
  id: string
  @ApiProperty({ type: String })
  email: string
  @ApiProperty({ type: String })
  name: string
  @ApiProperty({ type: String })
  createdAt: Date
  @ApiProperty({ type: String })
  updatedAt: Date
}

export class LoginResponseDto {
  @ApiProperty({ type: RegisterResponseDto })
  user: RegisterResponseDto

  @ApiProperty({ type: String })
  token: string
}
