import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common'
import { CategoryService } from './category.service'
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category-input.dto'
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CategoryResponseDto } from './dto/category-reponse.dto'
import { Public } from 'src/shared/decorators/public.decorator'

@Controller('category')
@ApiTags('Category')
@ApiBearerAuth()
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @Public()
  @ApiResponse({
    status: 201,
    description: 'Category created successfully',
    type: CategoryResponseDto
  })
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return await this.categoryService.createCategory(createCategoryDto)
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Categories retrieved successfully',
    type: [CategoryResponseDto]
  })
  async getCategories() {
    return await this.categoryService.getCategories()
  }

  @Put(':id')
  @ApiResponse({
    status: 200,
    description: 'Category updated successfully',
    type: CategoryResponseDto
  })
  async updateCategory(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return await this.categoryService.updateCategory(id, updateCategoryDto)
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'Category deleted successfully'
  })
  async deleteCategory(@Param('id') id: string) {
    return await this.categoryService.deleteCategory(id)
  }
}
