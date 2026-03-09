import { 
								Controller, Post, Get,
								Put, Param, Body
} from '@nestjs/common'
import { EscrowService } from './escrow.service';
import type { CreateEscrowDTO } from './escrow.dtos';

@Controller('escrows')
export class EscrowsController {
								
								constructor(private readonly service: EscrowService) {}

								@Post()
								async create(@Body() dto: CreateEscrowDTO) {
																const res = await this.service.createEscrow(dto);
																return res;
								}

								@Post(':id/fund')
								async fund(@Param('id') id: string){
																console.log(`Route Param, ${id}`)
																const state = await this.service.fundEscrow(id);
																return { state }
								}

								@Get(':id')
								fetchOne() {}

								@Get()
								list() {}

								@Post(':id/milestones/:milestone_id/deliver')
								milestoneDelivered() {} 

								@Post(':id/milestones/:milestone_id/approve')
								milestoneApproved() {} 

								@Post(':id/milestones/:milestone_id/reject')
								milestoneReject() {} 

								@Post(':id/release')
								release() {}  

								@Post(':id/refund')
								refund() {} 

								@Post(':id/disputes')
								createDistpute() {} 

								@Post('/disputes/:id/evidence')
								uploadEvidence() {} 

								@Post('disputes/:id/resolve')
								resolveDispute() {} 

								@Get(':id/ledger')
								ledger() {} 

								@Post(':id/audit')
								audits() {} 

}
