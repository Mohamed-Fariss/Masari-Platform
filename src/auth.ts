import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Accounts need all four variables (see README → "Login b Google").
// Without them Masari keeps working with the local, device-only profile.
export const accountsEnabled = Boolean(
  process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && process.env.DATABASE_URL,
);

export const { handlers, auth } = NextAuth({
  providers: accountsEnabled ? [Google] : [],
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 90 }, // stay signed in for 90 days
  trustHost: true,
  callbacks: {
    jwt({ token, account }) {
      // Without a database adapter Auth.js gives each sign-in a random id; use Google's own account id instead.
      if (account?.providerAccountId) token.sub = `google:${account.providerAccountId}`;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
