import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        try {
          const email = credentials?.email as string;
          const password = credentials?.password as string;

          console.log("=== DEBUG START ===");
          console.log("Typed email:", email);
          console.log("Typed password:", password);
          console.log("Env ADMIN_EMAIL:", process.env.ADMIN_EMAIL);
          console.log("Env hash exists:", !!process.env.ADMIN_PASSWORD_HASH);

          if (!email || !password) {
            console.log("Missing email or password");
            return null;
          }

          const isValidEmail = email === process.env.ADMIN_EMAIL;
          console.log("Email match:", isValidEmail);

          const isValidPassword = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH || ""
          );
          console.log("Password match:", isValidPassword);
          console.log("=== DEBUG END ===");

          if (isValidEmail && isValidPassword) {
            return { id: "1", email, name: "Admin" };
          }

          return null;
        } catch (err) {
          console.log("!!! AUTHORIZE CRASHED !!!", err);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  session: {
    strategy: "jwt",
  },
});