# Next.js White Label Starter

A production-ready Next.js starter template with authentication, payments, and email integration.

## Features

- 🔐 **Authentication**: Firebase Auth with NextAuth.js integration
- 💳 **Payments**: Stripe subscription handling with webhooks
- 📧 **Email Service**: Resend integration with email templates
- 🎨 **UI Components**: Tailwind CSS + Radix UI components
- 🗄️ **Database**: PostgreSQL with connection pooling
- 🌙 **Dark Mode**: Built-in theme support
- 📱 **Responsive**: Mobile-first design
- 🔒 **Type Safe**: Full TypeScript support

## Quick Start

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

### 3. Set Up Database

Run the migrations to create the necessary tables:

```bash
psql $DATABASE_URL -f migrations/001_create_users_table.sql
psql $DATABASE_URL -f migrations/002_create_nextauth_tables.sql
```

### 4. Configure Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication and Email/Password provider
3. Copy your Firebase config to `.env.local`

### 5. Configure Stripe

1. Create a Stripe account at [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your API keys and add them to `.env.local`
3. Create a product and price in Stripe
4. Set up webhook endpoint pointing to `/api/stripe/webhook`
5. Add webhook secret to `.env.local`

### 6. Configure Resend

1. Sign up at [Resend](https://resend.com)
2. Get your API key and add it to `.env.local`
3. Verify your domain for sending emails

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth endpoints
│   │   ├── stripe/        # Stripe webhooks & checkout
│   │   └── users/         # User management
│   ├── auth/              # Auth pages (signin, register)
│   └── settings/          # User settings page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── providers/        # Context providers
├── lib/                   # Utility functions
│   ├── auth/             # Auth configuration
│   ├── database/         # Database utilities
│   ├── email/            # Email templates & client
│   ├── firebase/         # Firebase config
│   └── stripe.ts         # Stripe helpers
├── types/                 # TypeScript type definitions
└── hooks/                 # Custom React hooks
```

## Key Files

- `src/lib/auth/config.ts` - NextAuth configuration
- `src/lib/stripe.ts` - Stripe integration utilities
- `src/lib/email/templates.ts` - Email templates
- `src/lib/database/index.ts` - Database connection and queries
- `src/app/layout.tsx` - Root layout with providers

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types
- `npm test` - Run tests

## Customization

### Theme

Edit the CSS variables in `src/app/globals.css` to customize colors:

```css
--brand-primary: 220 90% 56%;
--brand-primary-dark: 220 95% 45%;
```

### Email Templates

Modify email templates in `src/lib/email/templates.ts`

### Database Schema

Add new migrations in the `migrations/` folder

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Railway
- Render
- AWS Amplify
- Netlify
- Docker

## Security Considerations

- Always use environment variables for sensitive data
- Enable CORS and rate limiting in production
- Use HTTPS in production
- Regularly update dependencies
- Implement proper error handling
- Add input validation and sanitization

## Support

For issues and questions, please open an issue on GitHub.

## License

MIT