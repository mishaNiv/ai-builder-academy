import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError } from "better-auth/api";
import { db } from "@/db";
import { MIN_PASSWORD_LENGTH } from "@/lib/password-policy";
import { nameSchema, registrationFields } from "@/lib/registration";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg" }),
  advanced: { database: { generateId: "uuid" } },
  emailAndPassword: { enabled: true, minPasswordLength: MIN_PASSWORD_LENGTH },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const name = nameSchema.safeParse(user.name);
          if (!name.success) {
            throw new APIError("BAD_REQUEST", { message: "Enter a valid name." });
          }
          return { data: { ...user, name: name.data } };
        },
      },
    },
  },
  user: {
    additionalFields: registrationFields,
  },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
});
