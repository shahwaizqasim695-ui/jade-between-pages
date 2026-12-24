import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react';
import { contactSchema } from '@/lib/contact-schema';
import { submitContact } from '@/lib/contact.functions';
export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(form));
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next); return;
    }
    setErrors({}); mutation.mutate({ data: parsed.data });
  }
  if (mutation.data?.ok) return <div className="message-success" role="status"><Check size={32} /><h3>Your message is in good hands.</h3><p>Thank you for reaching out. Your enquiry has been securely received.</p><button className="text-link" onClick={() => mutation.reset()}>Write another message <ArrowUpRight size={16} /></button></div>;
  return <form className="contact-form" onSubmit={handleSubmit} noValidate>
    <div className="form-row">{(['name', 'email'] as const).map((field) => <div className="field" key={field}><label htmlFor={field}>{field === 'name' ? 'Your name' : 'Email address'} <span>*</span></label><input id={field} name={field} type={field === 'email' ? 'email' : 'text'} autoComplete={field} maxLength={field === 'email' ? 254 : 100} required aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `${field}-error` : undefined} placeholder={field === 'name' ? 'First and last name' : 'you@example.com'} />{errors[field] && <p className="field-error" id={`${field}-error`}>{errors[field]}</p>}</div>)}</div>
    <div className="field"><label htmlFor="subject">Subject <span>*</span></label><input id="subject" name="subject" placeholder="What would you like to share?" maxLength={150} required aria-invalid={Boolean(errors['subject'])} aria-describedby={errors['subject'] ? 'subject-error' : undefined} />{errors['subject'] && <p id="subject-error" className="field-error">{errors['subject']}</p>}</div>
    <div className="field"><label htmlFor="message">Your message <span>*</span></label><textarea id="message" name="message" rows={5} placeholder="A note, a question, a memory…" maxLength={5000} required aria-invalid={Boolean(errors['message'])} aria-describedby={errors['message'] ? 'message-error' : undefined} />{errors['message'] && <p id="message-error" className="field-error">{errors['message']}</p>}</div>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="trap" tabIndex={-1} autoComplete="off" /></div>
    {(mutation.isError || mutation.data?.ok === false) && <p className="field-error" role="alert">Your message could not be sent. Please try again, or use the email address alongside this form.</p>}
    <div className="form-bottom"><p>Your details are used only to respond to your enquiry.</p><button type="submit" className="button button-dark" disabled={mutation.isPending}>{mutation.isPending ? <><LoaderCircle className="spin" size={16} /> Sending…</> : <>Send message <ArrowUpRight size={16} /></>}</button></div>
  </form>;
}
