import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { UserModule } from './modules/user/user.module'
import { ProductModule } from './modules/product/product.module'
import { AuthModule } from './modules/auth/auth.module'
import { SharedModule } from './shared/shared.module'
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core'
import { AuthenticationGuard } from './modules/auth/guards/authentication-auth.guard'
import { TransformInterceptor } from './shared/interceptors/transform.interceptor'
import { CategoryModule } from './modules/category/category.module'
import { JwtModule } from '@nestjs/jwt'
import { RedisModule } from '@nestjs-modules/ioredis'

@Module({
  imports: [
    SharedModule,
    UserModule,
    ProductModule,
    AuthModule,
    CategoryModule,
    JwtModule.register({}),
    RedisModule.forRoot({
      type: 'single',
      options: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        password: process.env.REDIS_PASSWORD,
        username: process.env.REDIS_USERNAME,
        db: Number(process.env.REDIS_DATABASE)
      }
    })
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: AuthenticationGuard
    }
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: TransformInterceptor
    // }
  ]
})
export class AppModule {}
