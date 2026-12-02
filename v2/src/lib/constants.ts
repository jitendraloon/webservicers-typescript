export const SESSION_COOKIE = "lc_session" as const;

export const DEFAULT_CURRENCY = "USD" as const;

export const SUPPORTED_CURRENCIES = ["USD", "EUR", "GBP", "INR"] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export const ORDER_STATUS = [
  "PENDING",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
  "REFUNDED",
] as const;
export type OrderStatus = (typeof ORDER_STATUS)[number];

export const INVOICE_STATUS = [
  "DRAFT",
  "UNPAID",
  "PAID",
  "OVERDUE",
  "CANCELLED",
] as const;
export type InvoiceStatus = (typeof INVOICE_STATUS)[number];

export const SERVICE_STATUS = [
  "PENDING",
  "ACTIVE",
  "SUSPENDED",
  "CANCELLED",
] as const;
export type ServiceStatus = (typeof SERVICE_STATUS)[number];

export const TICKET_STATUS = [
  "OPEN",
  "AWAITING_REPLY",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
] as const;
export type TicketStatus = (typeof TICKET_STATUS)[number];

export const TICKET_PRIORITY = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;
export type TicketPriority = (typeof TICKET_PRIORITY)[number];

export const BILLING_CYCLE = ["MONTHLY", "QUARTERLY", "ANNUALLY", "ONCE"] as const;
export type BillingCycle = (typeof BILLING_CYCLE)[number];