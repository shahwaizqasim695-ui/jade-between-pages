import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
const valid = { name: 'A Reader', email: 'reader@example.com', subject: 'Book enquiry', message: 'I would like to know more about the book.', trap: '' };
describe('Contact validation', () => {
  it('accepts a complete reader enquiry and trims surrounding whitespace', () => { expect(contactSchema.parse({ ...valid, name: ' A Reader ' }).name).toBe('A Reader'); });
  it('rejects invalid email addresses', () => { expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false); });
  it('requires a name, subject, and meaningful message', () => { for (const field of ['name', 'subject', 'message']) expect(contactSchema.safeParse({ ...valid, [field]: '' }).success).toBe(false); });
  it('rejects messages over the form limit', () => { expect(contactSchema.safeParse({ ...valid, message: 'x'.repeat(5001) }).success).toBe(false); });
});
