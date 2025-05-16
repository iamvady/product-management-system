import { PrismaModel } from 'prisma/generated-models/swagger'

import { INestApplication } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

export default function configSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Product Management API')
    .setDescription('## The API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, config, {
    extraModels: [...PrismaModel.extraModels]
  })

  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true
    },
    customSiteTitle: 'Product Management API'
  })
}
