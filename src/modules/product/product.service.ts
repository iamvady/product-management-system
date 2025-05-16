import { BadRequestException, Injectable, LoggerService, NotFoundException } from '@nestjs/common'
import { PaginationInputDto } from 'src/shared/dto/pagination.dto'
import { PrismaService } from 'src/shared/services/prisma.service'
import { CreateProductDto, UpdateProductDto } from './dto/product-input.dto'
import { InjectRedis } from '@nestjs-modules/ioredis'
import Redis from 'ioredis'
import { Product } from '@prisma/client'

const PRODUCT_CACHE_KEY = '__PRODUCT_CACHE__'
const PRODUCT_CACHE_TTL = 5 * 60 // 5 minutes
const PRODUCT_CACHE_MAX_ITEMS = 20

@Injectable()
export class ProductService {
  constructor(
    private readonly prismaService: PrismaService,
    @InjectRedis() private readonly redis: Redis,
  ) { }

  async createProduct(data: CreateProductDto) {
    const { name, price, catgories } = data

    const product = await this.prismaService.product.create({
      data: {
        name,
        price,
        categories: {
          connect: catgories.map((category) => ({ id: category }))
        }
      },
      include: {
        categories: true
      }
    })

    await this.invalidateProductCache()

    return product
  }

  async getProducts(paginationDto: PaginationInputDto) {
    const { page, limit, skip } = paginationDto

    const cache = await this.getProductCache()

    if(cache.length - skip >= limit){
      const items = cache.slice(skip, skip + limit)
      const total = await this.prismaService.product.count()
      const totalPages = Math.ceil(total / limit)
      const hasNextPage = page < totalPages

      return {
        type: 'From cache',
        items,
        pagination: {
          total,
          page,
          limit,
          totalPages,
          hasNextPage
        }
      }
    }

    const [products, total] = await Promise.all([
      await this.prismaService.product.findMany({
        include: {
          categories: true
        },
        skip,
        take: limit
      }),
      await this.prismaService.product.count()
    ])
    const totalPages = Math.ceil(total / limit)
    const hasNextPage = page < totalPages

    return {
      type: 'From database',
      items: products,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage
      }
    }
  }

  getProductBySearch(search: string) {
    return this.prismaService.product.findMany({
      where: {
        name: {
          contains: search,
          mode: 'insensitive'
        }
      }
    })
  }

  async getProductById(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id },
      include: {
        categories: true
      }
    })

    if (!product) {
      throw new NotFoundException('Product not found')
    }

    return product
  }

  async toggleLikeProduct(productId: string, userId: string) {
    const product = await this.getProductById(productId)

    const productLike = await this.prismaService.productLikes.findFirst({
      where: {
        userId: userId,
        productId: product.id
      }
    })


    if (productLike) {
      await this.prismaService.$transaction(async (prisma) => {
        const result = await prisma.productLikes.delete({
          where: {
            id: productLike.id
          }
        })

        if (!result) throw new BadRequestException('Error deleting product like')

        await prisma.product.update({
          where: {
            id: product.id
          },
          data: {
            likeCount: {
              decrement: 1
            }
          }
        })

      })
    }

    await this.prismaService.$transaction(async (prisma) => {
      const result = await prisma.productLikes.create({
        data: {
          userId: userId,
          productId: product.id
        }
      })

      if (!result) throw new BadRequestException('Error creating product like')

      await prisma.product.update({
        where: {
          id: product.id
        },
        data: {
          likeCount: {
            increment: 1
          }
        }
      })
    })

    const updatedProduct = await this.getProductById(product.id)

    await this.invalidateProductCache()

    return updatedProduct
  }

  async updateProduct(id: string, data: Partial<UpdateProductDto>) {
    const { name, price, categories } = data

    await this.getProductById(id)

    const product = await this.prismaService.product.update({
      where: { id },
      data: {
        name,
        price,
        categories: {
          set: categories?.map((category) => ({ id: category })) || []
        }
      }
    })

    await this.invalidateProductCache()

    return product
  }

  async deleteProduct(id: string) {
    const product = await this.prismaService.product.delete({
      where: { id }
    })

    if (!product) {
      throw new NotFoundException('Product not found')
    }

    await this.invalidateProductCache()

    return
  }

  async getProductCache() : Promise<Product[]> {
    const cache = await this.redis.get(PRODUCT_CACHE_KEY)

    if (cache) {
      return JSON.parse(cache)
    }

    console.log('Cache not found, fetching from database')

    const products = await this.prismaService.product.findMany({
      include: {
        categories: true
      },
      take: PRODUCT_CACHE_MAX_ITEMS
    })

    await this.redis.set(PRODUCT_CACHE_KEY, JSON.stringify(products), 'EX', PRODUCT_CACHE_TTL)

    return products
  }

  async invalidateProductCache() {
    await this.redis.del(PRODUCT_CACHE_KEY)
  }
}
