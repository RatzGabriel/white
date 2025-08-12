import Stripe from 'stripe';

// Make Stripe optional - only initialize if configured
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

export const stripe = stripeSecretKey 
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2025-07-30.basil',
      typescript: true,
    })
  : null;

// Helper to check if Stripe is configured
export const isStripeConfigured = () => !!stripeSecretKey;

export const PRICE_IDS = {
  pro: process.env.STRIPE_PRICE_ID_PRO,
} as const;

export type PriceTier = keyof typeof PRICE_IDS;

export interface CreateCheckoutSessionParams {
  priceId: string;
  customerId?: string;
  customerEmail?: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export async function createCheckoutSession({
  priceId,
  customerId,
  customerEmail,
  successUrl,
  cancelUrl,
  metadata,
}: CreateCheckoutSessionParams) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer: customerId,
    customer_email: !customerId ? customerEmail : undefined,
    metadata,
    allow_promotion_codes: true,
    billing_address_collection: 'required',
  });

  return session;
}

export async function createCustomer(email: string, metadata?: Record<string, string>) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const customer = await stripe.customers.create({
    email,
    metadata,
  });

  return customer;
}

export async function getCustomerByEmail(email: string) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const customers = await stripe.customers.list({
    email,
    limit: 1,
  });

  return customers.data[0] || null;
}

export async function getSubscription(subscriptionId: string) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  return subscription;
}

export async function cancelSubscription(subscriptionId: string, immediate = true) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  if (immediate) {
    // Cancel immediately
    const subscription = await stripe.subscriptions.cancel(subscriptionId);
    return subscription;
  } else {
    // Cancel at period end
    const subscription = await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
    return subscription;
  }
}

export async function reactivateSubscription(subscriptionId: string) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const subscription = await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: false,
  });
  return subscription;
}

export async function createPortalSession(customerId: string, returnUrl: string) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });

  return session;
}

export async function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
  endpointSecret: string
) {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  return stripe.webhooks.constructEvent(payload, signature, endpointSecret);
}

export async function checkUserSubscription(email: string): Promise<{
  isActive: boolean;
  customerId?: string;
  subscriptionId?: string;
  status?: string;
}> {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }
  
  try {
    const customer = await getCustomerByEmail(email);
    if (!customer) {
      return { isActive: false };
    }

    // Get ALL subscriptions, not just one
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      status: 'active',
      limit: 100, // Get all active subscriptions
    });

    if (subscriptions.data.length > 0) {
      // Return the most recent active subscription
      const sortedSubs = subscriptions.data.sort((a, b) => b.created - a.created);
      const subscription = sortedSubs[0];
      
      console.log(`Found ${subscriptions.data.length} active subscription(s) for ${email}`);
      
      return {
        isActive: true,
        customerId: customer.id,
        subscriptionId: subscription.id,
        status: subscription.status,
      };
    }

    return { isActive: false, customerId: customer.id };
  } catch (error) {
    console.error('Error checking subscription:', error);
    return { isActive: false };
  }
}