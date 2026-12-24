import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Please use no more than 100 characters.'),
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  subject: z.string().trim().min(2, 'Please enter a subject.').max(150, 'Please use no more than 150 characters.'),
  message: z.string().trim().min(10, 'Please write a message of at least 10 characters.').max(5000, 'Please use no more than 5,000 characters.'),
  trap: z.string().max(200).default(''),
});
export type ContactInput = z.infer<typeof contactSchema>;
