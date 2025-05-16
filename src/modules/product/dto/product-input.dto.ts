import { ApiProperty } from '@nestjs/swagger'
import { IsArray, IsNotEmpty, IsOptional, Min } from 'class-validator'

export class CreateProductDto {
  @ApiProperty({ type: String })
  @IsNotEmpty()
  name: string

  @ApiProperty({ type: Number })
  @Min(0)
  price: number

  @ApiProperty({ type: Array<string> })
  @IsArray()
  catgories: string[]
}

export class UpdateProductDto {
  @ApiProperty({ type: String })
  @IsOptional()
  name?: string

  @ApiProperty({ type: Number })
  @IsOptional()
  @Min(0)
  price?: number

  @ApiProperty({ type: Array<string> })
  @IsOptional()
  categories?: string[]
}
