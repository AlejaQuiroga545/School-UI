import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

interface User {
  id: string;
  name: string;
  email: string;
  role: "Student" | "Admin";
  password?: string;
}

// Simulación de usuarios en memoria (mock DB temporal)
const mockUsers: User[] = [
  { id: "1", name: "Demo Student", email: "student@correo.com", password: "123456", role: "Student" },
  { id: "2", name: "Demo Admin", email: "admin@correo.com", password: "admin123", role: "Admin" },
];

const handler = NextAuth({
  providers: [
    // 🌐 Google Sign-In
    GoogleProvider({
      clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // 🔑 Email/Password Sign-In
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = mockUsers.find(
          (u) =>
            u.email === credentials?.email &&
            u.password === credentials?.password
        );

        if (!user) throw new Error("Invalid credentials");
        return user;
      },
    }),
  ],

  // 👇 Permitir crear sesión con Google o credenciales
  callbacks: {
    async signIn({ user, account }) {
      // Si viene de Google y no está en mockUsers, lo añadimos
      if (account?.provider === "google") {
        const existing = mockUsers.find((u) => u.email === user.email);
        if (!existing) {
          mockUsers.push({
            id: Date.now().toString(),
            name: user.name || "Google User",
            email: user.email!,
            role: "Student", // por defecto
          });
        }
      }
      return true;
    },

    async session({ session }) {
      // Añadimos el rol al objeto de sesión
      const dbUser = mockUsers.find((u) => u.email === session.user?.email);
      if (dbUser) (session.user as any).role = dbUser.role;
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };