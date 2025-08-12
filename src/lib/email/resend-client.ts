import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailData {
  from: {
    email: string;
    name: string;
  };
  to: Array<{
    email: string;
    name?: string;
  }>;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(data: EmailData) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('Resend API key not configured, skipping email send');
    return { id: 'mock-email-id' };
  }

  try {
    const result = await resend.emails.send({
      from: `${data.from.name} <${data.from.email}>`,
      to: data.to.map(recipient => 
        recipient.name ? `${recipient.name} <${recipient.email}>` : recipient.email
      ),
      subject: data.subject,
      html: data.html,
      text: data.text,
    });

    return result;
  } catch (error) {
    console.error('Failed to send email:', error);
    throw new Error('Failed to send email');
  }
}