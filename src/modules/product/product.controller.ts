import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common'
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CurrentUser } from 'src/shared/decorators/current-user.decorator'
import { PaginationInputDto } from 'src/shared/dto/pagination.dto'
import { CreateProductDto, UpdateProductDto } from './dto/product-input.dto'
import { ProductResponseDto, ProductResponseWithPaginationDto } from './dto/product-response.dto'
import { ProductService } from './product.service'
import { Public } from 'src/shared/decorators/public.decorator'

@Controller('products')
@ApiTags('Product')
@ApiBearerAuth()
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Product created successfully',
    type: ProductResponseDto
  })
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return this.productService.createProduct(createProductDto)
  }

  @Get()
  @Public()
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
    type: ProductResponseWithPaginationDto
  })
  async getProducts(@Query() pagination: PaginationInputDto) {
    return this.productService.getProducts(pagination)
  }

  @Get('search')
  @Public()
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
    type: ProductResponseDto,
    isArray: true
  })
  async searchProducts(@Param('q') q: string, @Param('page') page: number, @Param('limit') limit: number) {
    return this.productService.getProductBySearch(q)
  }

  @Post(':id/like')
  @ApiResponse({
    status: 200,
    description: 'Product liked successfully',
    type: ProductResponseDto
  })
  async toggleLikeProduct(@Param('id') id: string, @CurrentUser() user: { userId: string }) {
    return this.productService.toggleLikeProduct(id, user.userId)
  }

  @Get(':id')
  @Public()
  @ApiResponse({
    status: 200,
    description: 'Product retrieved successfully',
    type: ProductResponseDto
  })
  async getProductById(@Param('id') id: string) {
    return this.productService.getProductById(id)
  }

  @Put(':id')
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully',
    type: ProductResponseDto
  })
  async updateProduct(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.updateProduct(id, updateProductDto)
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'Product deleted successfully',
    type: ProductResponseDto
  })
  async deleteProduct(@Param('id') id: string) {
    return this.productService.deleteProduct(id)
  }
}
