/* ===============================
   ESCROW DTOs
================================ */

export interface CreateEscrowDTO {
  buyerId: string
  sellerId: string
  currency: string
  amount: number
  description?: string
  milestones?: MilestoneInputDTO[]
  autoReleaseDays?: number
}

export interface EscrowResponseDTO {
  id: string
  buyerId: string
  sellerId: string
  status: EscrowStatus
  currency: string
  amount: number
  description?: string
  milestones: MilestoneDTO[]
  createdAt: string
  updatedAt: string
}

export interface EscrowListItemDTO {
  id: string
  buyerId: string
  sellerId: string
  status: EscrowStatus
  amount: number
  currency: string
  createdAt: string
}


/* ===============================
   MILESTONE DTOs
================================ */

export interface MilestoneInputDTO {
  title: string
  amount: number
}

export interface MilestoneDTO {
  id: string
  escrowId: string
  title: string
  amount: number
  status: MilestoneStatus
  deliveredAt?: string
  approvedAt?: string
  createdAt: string
  updatedAt: string
}


/* ===============================
   PAYMENT DTOs
================================ */

export interface FundEscrowDTO {
  paymentMethodId: string
}

export interface PaymentResponseDTO {
  transactionId: string
  escrowId: string
  status: PaymentStatus
  providerReference?: string
}


/* ===============================
   LEDGER DTOs
================================ */

export interface LedgerEntryDTO {
  id: string
  transactionId: string
  accountType: LedgerAccountType
  debit: number
  credit: number
  currency: string
  createdAt: string
}


/* ===============================
   DISPUTE DTOs
================================ */

export interface OpenDisputeDTO {
  reason: string
  description?: string
}

export interface DisputeResponseDTO {
  id: string
  escrowId: string
  status: DisputeStatus
  reason: string
  description?: string
  createdAt: string
  resolvedAt?: string
  resolution?: DisputeResolution
}


/* ===============================
   AUDIT
================================ */

export interface AuditLogDTO {
  id: string
  entityType: string
  entityId: string
  action: string
  actorId: string
  actorRole: string
  previousState?: string
  newState?: string
  metadata?: Record<string, any>
  createdAt: string
}


/* ===============================
   WALLET
================================ */

export interface WalletBalanceDTO {
  userId: string
  availableBalance: number
  pendingBalance: number
  currency: string
  updatedAt: string
}


/* ===============================
   PAGINATION
================================ */

export interface PaginationDTO {
  page: number
  pageSize: number
  totalRecords: number
  totalPages: number
}


/* ===============================
   ENUMS
================================ */

export enum EscrowStatus {
  CREATED = "CREATED",
  FUNDED = "FUNDED",
  IN_PROGRESS = "IN_PROGRESS",
  DELIVERED = "DELIVERED",
  COMPLETED = "COMPLETED",
  DISPUTED = "DISPUTED",
  REFUNDED = "REFUNDED",
  CANCELLED = "CANCELLED"
}

export enum MilestoneStatus {
  CREATED = "CREATED",
  FUNDED = "FUNDED",
  IN_PROGRESS = "IN_PROGRESS",
  DELIVERED = "DELIVERED",
  APPROVED = "APPROVED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED"
}

export enum PaymentStatus {
  INITIATED = "INITIATED",
  AUTHORIZED = "AUTHORIZED",
  PROCESSING = "PROCESSING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
  REFUNDED = "REFUNDED"
}

export enum TransactionStatus {
  PENDING = "PENDING",
  POSTED = "POSTED",
  SETTLED = "SETTLED",
  FAILED = "FAILED",
  REVERSED = "REVERSED"
}

export enum DisputeStatus {
  OPEN = "OPEN",
  UNDER_REVIEW = "UNDER_REVIEW",
  RESOLVED_BUYER = "RESOLVED_BUYER",
  RESOLVED_SELLER = "RESOLVED_SELLER",
  CLOSED = "CLOSED"
}

export enum LedgerAccountType {
  ESCROW = "ESCROW",
  BUYER_WALLET = "BUYER_WALLET",
  SELLER_WALLET = "SELLER_WALLET",
  PLATFORM_FEES = "PLATFORM_FEES",
  HOLDING = "HOLDING",
  REFUND = "REFUND"
}

export enum DisputeResolution {
  BUYER_REFUND = "BUYER_REFUND",
  SELLER_RELEASE = "SELLER_RELEASE",
  SPLIT = "SPLIT"
}
