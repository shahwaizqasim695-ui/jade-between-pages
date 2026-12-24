import { createServerFn } from '@tanstack/react-start';
import { notifyOwner } from '@lovable.dev/email-js';
import { contactSchema } from './contact-schema';
export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('contact_submissions').insert({
      id, name: data.name, email: data.email, subject: data.subject, message: data.message, is_spam: Boolean(data.trap),
    });
    if (error) { console.error('Contact storage failed', error.code); return { ok: false }; }
    if (!data.trap) {
      const result = await notifyOwner({ subject: 'Justice4Jade — new contact enquiry', text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` });
      console.log('owner notification', JSON.stringify(result));
    }
    return { ok: true };
  });
