import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { createCheckoutSession, getCustomerByEmail, createCustomer } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { priceId } = await req.json();
    
    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
    }

    // Get or create Stripe customer
    let customer = await getCustomerByEmail(session.user.email);
    if (!customer) {
      customer = await createCustomer(session.user.email, {
        name: session.user.name || undefined,
      });
    }

    // Create checkout session
    const checkoutSession = await createCheckoutSession({
      priceId,
      customerId: customer.id,
      successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/settings?success=true`,
      cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/settings?canceled=true`,
      metadata: {
        userId: session.user.id,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Create checkout session error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}