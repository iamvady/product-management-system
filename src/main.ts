import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common'
import configSwagger from './shared/swagger'
import { HttpExceptionFilter } from './shared/filters/http-exception.filter'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const logger = new Logger('Bootstrap')

  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
  })

  app.setGlobalPrefix('api')

  app.useGlobalFilters(new HttpExceptionFilter())

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      errorHttpStatusCode: 400,
      stopAtFirstError: true,
      exceptionFactory: (validationErrors) => {
        const firstError = validationErrors?.[0]
        const constraints = firstError?.constraints
        const firstConstraintKey = constraints ? Object.keys(constraints)[0] : undefined
        const errorMessage = constraints && firstConstraintKey ? constraints[firstConstraintKey] : 'Validation failed'
        return new BadRequestException(errorMessage)
      }
    })
  )

  configSwagger(app)

  await app.listen(process.env.PORT ?? 3000)

  let baseUrl = app.getHttpServer().address()

  if (typeof baseUrl == 'object' && (baseUrl.address === '0.0.0.0' || baseUrl.address.includes('::'))) {
    baseUrl = 'localhost'
  }
  const url = `http://${baseUrl}:${process.env.PORT ?? 3000}${'/api'}`

  logger.log(`Listening to ${url}`)
}
bootstrap()
