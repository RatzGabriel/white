import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import { query } from "@/lib/database";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        try {
          // Authenticate with Firebase
          const userCredential = await signInWithEmailAndPassword(
            auth,
            credentials.email,
            credentials.password
          );

          const firebaseUser = userCredential.user;

          // Get or create user in database
          const users = await query(
            'SELECT id, email, name, role FROM users WHERE email = $1',
            [firebaseUser.email]
          );

          if (users.length === 0) {
            // Create user if doesn't exist
            const result = await query(
              'INSERT INTO users (email, name, role, firebase_uid) VALUES ($1, $2, $3, $4) RETURNING id, name, role',
              [
                firebaseUser.email,
                firebaseUser.displayName || 'User',
                'free',
                firebaseUser.uid
              ]
            );
            
            return {
              id: String(result[0].id),
              email: firebaseUser.email!,
              name: result[0].name,
              role: result[0].role
            };
          }

          return {
            id: String(users[0].id),
            email: users[0].email,
            name: users[0].name,
            role: users[0].role
          };
        } catch (error) {
          console.error("Auth error:", error);
          throw new Error("Authentication failed");
        }
      }
    })
  ],
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.id as string,
          email: token.email as string,
          name: token.name as string,
          role: token.role as string
        };
      }
      return session;
    }
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};