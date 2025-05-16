import { ArgumentsHost, Catch, HttpException, Logger, ExceptionFilter } from '@nestjs/common'

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name)

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()

    const response = ctx.getResponse()
    const request = ctx.getRequest()

    const status = exception.getStatus ? exception.getStatus() : 500

    const message = exception.message

    this.logger.error(`${status} - Error message "${message}" at endpoint: ${request.url}`)

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      message: message,
      stack: exception.stack
    })
  }
}
