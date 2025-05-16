import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/shared/services/prisma.service'
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category-input.dto'
import { CategoryResponseDto } from './dto/category-reponse.dto'

@Injectable()
export class CategoryService {
  constructor(private readonly prismaService: PrismaService) {
    // Constructor logic here
  }

  // Define your service methods here
  async createCategory({ name, parentCategoryId }: CreateCategoryDto) {
    return await this.prismaService.category.create({
      data: {
        name,
        parentCategoryId
      }
    })
  }

  async getCategories() {
    const categories = await this.prismaService.category.findMany({
      include: {
        parentCategory: true,
        childrenCategories: true
      }
    })
    return categories.map((category) => {
      return {
        id: category.id,
        name: category.name,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
        parentCategory: category.parentCategory,
        childrenCategories: category.childrenCategories
      }
    })
  }

  async updateCategory(id: string, { name, parentCategoryId }: UpdateCategoryDto) {
    const category = await this.prismaService.category.update({
      where: {
        id
      },
      data: {
        name,
        parentCategoryId
      },
      include: {
        parentCategory: true,
        childrenCategories: true
      }
    })

    return category
  }

  async deleteCategory(id: string): Promise<void> {
    await this.prismaService.category.delete({
      where: {
        id
      }
    })
  }
}
