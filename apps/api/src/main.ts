import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { Module } from '@nestjs/common'
import { SessionGateway } from './gateway'
import { AnalyticsService } from './analytics/analytics.service'
import { SessionStore } from './storage/session.store'

@Module({
  providers: [AnalyticsService, SessionGateway, SessionStore],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors()
  await app.listen(3000)
  console.log('API running')
}

bootstrap()
