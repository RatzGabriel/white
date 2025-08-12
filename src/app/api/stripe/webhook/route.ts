import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { constructWebhookEvent } from '@/lib/stripe';
import { query } from '@/lib/database';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = headers().get('stripe-signature') as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  let event: Stripe.Event;

  try {
    event = await constructWebhookEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Update user subscription status
        if (session.customer_email) {
          await query(
            `UPDATE users 
             SET stripe_customer_id = $1, 
                 stripe_subscription_id = $2,
                 role = 'pro',
                 updated_at = CURRENT_TIMESTAMP
             WHERE email = $3`,
            [session.customer, session.subscription, session.customer_email]
          );
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        
        await query(
          `UPDATE users 
           SET role = $1,
               updated_at = CURRENT_TIMESTAMP
           WHERE stripe_subscription_id = $2`,
          [subscription.status === 'active' ? 'pro' : 'free', subscription.id]
        );
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        
        await query(
          `UPDATE users 
           SET role = 'free',
               stripe_subscription_id = NULL,
               updated_at = CURRENT_TIMESTAMP
           WHERE stripe_subscription_id = $1`,
          [subscription.id]
        );
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        console.log('Payment failed for customer:', invoice.customer);
        // You could send an email notification here
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}