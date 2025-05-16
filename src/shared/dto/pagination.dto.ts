import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { IsOptional, Min } from 'class-validator'

export class PaginationDto {
  @ApiProperty({ type: Number })
  page: number
  @ApiProperty({ type: Number })
  limit: number
  @ApiProperty({ type: Number })
  total: number
  @ApiProperty({ type: Number })
  totalPages: number
  @ApiProperty({ type: Boolean })
  hasNextPage: boolean
}

export class PaginationInputDto {
  @ApiPropertyOptional({ name: 'page', required: false, type: Number, description: 'Page number' })
  @IsOptional()
  @Transform(({ value }) => parseInt(value), {
    toClassOnly: true
  })
  @Min(1)
  @Type(() => Number)
  readonly page: number = 1

  @ApiPropertyOptional({ name: 'limit', required: false, type: Number, description: 'Number of items per page' })
  @IsOptional()
  @Transform(({ value }) => parseInt(value), {
    toClassOnly: true
  })
  @Min(1)
  readonly limit: number = 10

  constructor(page: number, limit: number) {
    this.page = page || 1
    this.limit = limit || 10
  }
  get skip() {
    return (this.page - 1) * this.limit
  }
}
