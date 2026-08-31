import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined
        const password = credentials?.password as string | undefined

        const demoEmail = process.env.AUTH_DEMO_EMAIL
        const demoPassword = process.env.AUTH_DEMO_PASSWORD

        if (
          email &&
          password &&
          demoEmail &&
          demoPassword &&
          email === demoEmail &&
          password === demoPassword
        ) {
          return {
            id: "demo-user",
            name: email.split("@")[0],
            email,
          }
        }

        return null
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
})
