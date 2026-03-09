import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { EscrowsController } from './escrows.controller';
import { EscrowService } from './escrow.service';
import Keyv  from 'keyv';
import { CacheableMemory } from 'cacheable';
import KeyvRedis from '@keyv/redis';
import { createKeyv } from '@keyv/redis';
import { PrismaService } from '../../prisma.service'
import { ConfigModule } from '@nestjs/config';

@Module({
								imports: [
								CacheModule.registerAsync({
																useFactory: async () => {
																								return {
																																stores: [
																																								new KeyvRedis('redis://localhost:6379'),
																																],
																								}; },
																}),
								],
								controllers: [EscrowsController],
								providers: [EscrowService, PrismaService],
})

export class EscrowModule {}
