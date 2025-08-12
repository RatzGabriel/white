export const emailTemplates = {
  welcome: (name: string) => ({
    subject: 'Welcome to Our Platform!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">Welcome, ${name}!</h1>
        <p style="color: #666; line-height: 1.6;">
          Thank you for joining our platform. We're excited to have you on board!
        </p>
        <p style="color: #666; line-height: 1.6;">
          Get started by exploring your dashboard and setting up your profile.
        </p>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px;">
            If you have any questions, please don't hesitate to reach out to our support team.
          </p>
        </div>
      </div>
    `,
    text: `Welcome, ${name}! Thank you for joining our platform. We're excited to have you on board!`
  }),

  passwordReset: (name: string, resetLink: string) => ({
    subject: 'Reset Your Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">Password Reset Request</h1>
        <p style="color: #666; line-height: 1.6;">
          Hi ${name},
        </p>
        <p style="color: #666; line-height: 1.6;">
          We received a request to reset your password. Click the button below to create a new password:
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetLink}" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Reset Password
          </a>
        </div>
        <p style="color: #666; line-height: 1.6;">
          If you didn't request this, you can safely ignore this email.
        </p>
        <p style="color: #999; font-size: 12px; margin-top: 30px;">
          This link will expire in 1 hour for security reasons.
        </p>
      </div>
    `,
    text: `Hi ${name}, We received a request to reset your password. Visit this link to reset it: ${resetLink}`
  }),

  subscriptionConfirmation: (name: string, plan: string, features: string[]) => ({
    subject: 'Subscription Confirmed',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">Subscription Confirmed!</h1>
        <p style="color: #666; line-height: 1.6;">
          Hi ${name},
        </p>
        <p style="color: #666; line-height: 1.6;">
          Your ${plan} subscription is now active. Here's what's included:
        </p>
        <ul style="color: #666; line-height: 1.8;">
          ${features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        <p style="color: #666; line-height: 1.6;">
          You can manage your subscription anytime from your account settings.
        </p>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px;">
            Thank you for your support!
          </p>
        </div>
      </div>
    `,
    text: `Hi ${name}, Your ${plan} subscription is now active. Features included: ${features.join(', ')}`
  }),

  subscriptionCancellation: (name: string) => ({
    subject: 'Subscription Cancelled',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">Subscription Cancelled</h1>
        <p style="color: #666; line-height: 1.6;">
          Hi ${name},
        </p>
        <p style="color: #666; line-height: 1.6;">
          Your subscription has been cancelled. You'll continue to have access to premium features until the end of your current billing period.
        </p>
        <p style="color: #666; line-height: 1.6;">
          We'd love to have you back anytime. If you have any feedback about why you cancelled, we'd appreciate hearing from you.
        </p>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px;">
            Thank you for being a valued customer.
          </p>
        </div>
      </div>
    `,
    text: `Hi ${name}, Your subscription has been cancelled. You'll continue to have access until the end of your billing period.`
  })
};