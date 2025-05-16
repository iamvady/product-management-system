import { ApiProperty } from '@nestjs/swagger'

export class CategoryResponseDto {
  @ApiProperty({ type: String })
  id: string
  @ApiProperty({ type: String })
  name: string
  @ApiProperty({ type: String })
  createdAt: Date
  @ApiProperty({ type: String })
  updatedAt: Date

  @ApiProperty({ type: Object })
  parentCategory: object
  @ApiProperty({ type: Array<object> })
  childrenCategories: object[]
}
