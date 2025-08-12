import { sendEmail as sendResendEmail } from './resend-client';
import { emailTemplates } from './templates';

export interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

export { emailTemplates };

export async function sendEmail(
  to: string,
  template: EmailTemplate,
  variables?: Record<string, string>
): Promise<void> {
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'noreply@yourdomain.com';
  const fromName = process.env.RESEND_FROM_NAME || 'Your App';

  const emailData = {
    from: {
      email: fromEmail,
      name: fromName
    },
    to: [{
      email: to,
      name: variables?.name || 'User'
    }],
    subject: template.subject,
    html: template.html,
    text: template.text || template.html.replace(/<[^>]*>/g, '')
  };

  try {
    await sendResendEmail(emailData);
  } catch (error) {
    console.error('Failed to send email:', error);
    throw new Error('Failed to send email');
  }
}

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const template = emailTemplates.welcome(name);
  await sendEmail(email, template, { name });
}

export async function sendPasswordResetEmail(
  email: string,
  name: string,
  resetToken: string
): Promise<void> {
  const resetLink = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${resetToken}`;
  const template = emailTemplates.passwordReset(name, resetLink);
  await sendEmail(email, template, { name });
}

export async function sendSubscriptionConfirmationEmail(
  email: string,
  name: string,
  plan: string,
  features: string[]
): Promise<void> {
  const template = emailTemplates.subscriptionConfirmation(name, plan, features);
  await sendEmail(email, template, { name });
}

export async function sendSubscriptionCancellationEmail(
  email: string,
  name: string
): Promise<void> {
  const template = emailTemplates.subscriptionCancellation(name);
  await sendEmail(email, template, { name });
}