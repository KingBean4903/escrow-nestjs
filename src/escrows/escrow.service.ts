import { Injectable, Inject } from '@nestjs/common'
import { randomUUID } from 'node:crypto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { type Cache } from 'cache-manager';
import type { EscrowStatus, CreateEscrowDTO } from './escrow.dtos'
import { PrismaService } from '../../prisma.service'

const transitions = {
								CREATED: {
																fund: "FUNDED",
																cancel: "CANCELLED"
								},
								FUNDED: {
																startWork: "IN_PROGRESS",
																refund: "REFUNDED"
								},
								IN_PROGRESS: {
																deliver: "DELIVERED"
								},
								DELIVERED: {
																approve: "COMPLETED",
																dispute: "DISPUTED"
								}
} as const

type EscrowAction = 
								| "fund"
								| "startWork"
								| "deliver"
								| "approve"
								| "dispute"

@Injectable()
export class EscrowService {

								constructor(
																private prisma: PrismaService,
																@Inject(CACHE_MANAGER) private cacheManager: Cache
								) {}

								transition(
																state: EscrowStatus, 
																action: EscrowAction 
								) {
																
																const allowed = transitions[state]

																if (!allowed) {
																								throw new Error("Unknown State")
																}

																const nextState = allowed[action]

																if (!nextState) {
																								throw new Error(`Invalid transition: ${state} -> ${action}`)
																}

																return nextState as EscrowStatus;
								}

								async applyTransition(
																escrowId: string,
																action: EscrowAction
								) {

																const state = await this.getEscrowState(escrowId)

																if (!state) {
																								throw new Error("Escrow not found")
																}

																const currentState = state as EscrowStatus;

																const nextState = this.transition(currentState, action)

																await this.setEscrowState(escrowId, nextState)

																return nextState;
								}
								
								async getEscrowState(escrowId: string) {
																const state = await this.cacheManager.get(`escrow:${escrowId}:state`)

																if (!state) {
																								throw new Error("State not found")
																}

																return state as EscrowStatus
								}

								async setEscrowState(escrowId: string, state: string) {
																return await this.cacheManager.set(`escrow:${escrowId}:state`, state, 0)
								}

								async createEscrow(payload: CreateEscrowDTO) {
											
																const escrow = await this.saveEscrow(payload)
																
																const success = await this.setEscrowState(escrow.id, "CREATED")

																return { escrowId: escrow.id, success };
								}

								async saveEscrow(payload: CreateEscrowDTO) {
																
																const result = await this.prisma.$transaction(async (tx) => {
																								
																								const escrow = await tx.escrow.create({
																																data : {
																																								sellerId: payload.sellerId,
																																								buyerId: payload.buyerId, 
																																								currency: payload.currency,
																																								amount: payload.amount, 
																																								milestones: {
																																																create: payload.milestones?.map(m => ({
																																																								title: m.title,
																																																								amount: m.amount
																																																}))
																																								}
																																}
																								})

																								return escrow;

																})

																return result;
								}

								async fundEscrow(escrowId: string) {
								
																const newState = await this.applyTransition(
																								escrowId,
																								"fund"
																);

																await this.prisma.$transaction(async (tx) => {

																								const updateEscrow = await tx.escrow.update({
																																where: { id : escrowId },
																																data: { status: "FUNDED" }
																								});

																const updateMilestones = await tx.milestone.updateMany({
																																where: { escrowId: escrowId },
																																data: { status: "IN_PROGRESS" }
																								})

																});

																return newState;
																
								}


} 


