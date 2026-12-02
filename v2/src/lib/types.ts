import type {
  OrderStatus,
  InvoiceStatus,
  ServiceStatus,
  TicketStatus,
  TicketPriority,
  BillingCycle,
} from "./constants";

export type UserRole = "USER" | "ADMIN";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface ProductPackage {
  id: string;
  productId: string;
  name: string;
  priceCents: number;
  currency: string;
  billingCycle: BillingCycle;
  features: string[] | null;
  isPopular: boolean;
  sortOrder: number;
}

export interface Product {
  id: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  status: "ACTIVE" | "DRAFT" | "ARCHIVED";
  featured: boolean;
  packages: ProductPackage[];
}

export interface OrderItem {
  id: string;
  productId: string;
  packageId: string | null;
  quantity: number;
  unitPriceCents: number;
  productName?: string;
  packageName?: string | null;
}

export interface Order {
  id: string;
  reference: string;
  userId: string;
  status: OrderStatus;
  totalCents: number;
  currency: string;
  notes: string | null;
  items: OrderItem[];
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  amountCents: number;
  quantity: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  userId: string;
  orderId: string | null;
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
  currency: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  dueAt: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface ClientService {
  id: string;
  orderId: string;
  userId: string;
  productId: string;
  packageId: string | null;
  cycle: BillingCycle;
  status: ServiceStatus;
  productName?: string;
  packageName?: string | null;
  nextDueAt: string | null;
  createdAt: string;
}

export interface BalanceMovement {
  id: string;
  type: "CREDIT" | "DEBIT";
  amountCents: number;
  currency: string;
  reference: string | null;
  description: string | null;
  createdAt: string;
}

export interface TicketMessage {
  id: string;
  senderType: "USER" | "ADMIN" | "SYSTEM";
  body: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  userId: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  customerName?: string;
  customerEmail?: string;
  messages?: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  href: string | null;
  read: boolean;
  createdAt: string;
}