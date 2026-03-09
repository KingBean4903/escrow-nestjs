import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EscrowModule } from './escrows/escrow.module';
import { ConfigModule } from '@nestjs/config';
import dotenv from 'dotenv'
@Module({
  imports: [
																
					   ConfigModule.forRoot({
																isGlobal: true
								}),
										EscrowModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
