import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class CreateCategoryDto {
  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  name: string

  @ApiProperty({ type: String })
  @IsOptional()
  parentCategoryId?: string
}

export class UpdateCategoryDto {
  @ApiProperty({ type: String })
  @IsOptional()
  @IsString()
  name?: string

  @ApiProperty({ type: String })
  @IsOptional()
  parentCategoryId?: string
}
