import { z } from "zod";

// SSOT: dipakai oleh form (client) dan API route (server)
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
