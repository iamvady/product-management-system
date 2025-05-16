import { ApiProperty } from '@nestjs/swagger'
import { CategoryResponseDto } from 'src/modules/category/dto/category-reponse.dto'
import { PaginationDto } from 'src/shared/dto/pagination.dto'

export class ProductResponseDto {
  @ApiProperty({ type: String })
  id: string

  @ApiProperty({ type: String })
  name: string

  @ApiProperty({ type: Number })
  price: number

  @ApiProperty({ type: Number })
  likeCount: number

  @ApiProperty({ type: [CategoryResponseDto] })
  categories: CategoryResponseDto[]

  @ApiProperty({ type: String })
  createdAt: Date

  @ApiProperty({ type: String })
  updatedAt: Date
}

export class ProductResponseWithPaginationDto {
  @ApiProperty({ type: [ProductResponseDto] })
  data: ProductResponseDto[]

  @ApiProperty({ type: PaginationDto })
  pagination: PaginationDto
}
