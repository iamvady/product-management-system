import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PrismaService } from './services/prisma.service'

const sharedServices = [PrismaService]

@Global()
@Module({
  imports: [JwtModule],
  providers: [...sharedServices],
  exports: sharedServices
})
export class SharedModule {}
