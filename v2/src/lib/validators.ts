import { z } from "zod";
import { SUPPORTED_CURRENCIES } from "./constants";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email").toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  packageId: z.string().min(1),
  quantity: z.number().int().min(1).max(100).default(1),
});

export const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1, "At least one item is required"),
  currency: z.enum(SUPPORTED_CURRENCIES).default("USD"),
  notes: z.string().trim().max(2000).optional(),
});

export const ticketSchema = z.object({
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(10000),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
});

export const ticketReplySchema = z.object({
  body: z.string().trim().min(1).max(10000),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(100),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
export type TicketInput = z.infer<typeof ticketSchema>;