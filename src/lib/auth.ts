import { dash, sendEmail } from "@better-auth/infra";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

const client = new MongoClient(uri);
const db = client.db("black-coffee-store");

const apiKey = process.env.BETTER_AUTH_API_KEY;

export const auth = betterAuth({
  plugins: [
    dash({
      apiKey,
    }),
  ],

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,

    async sendVerificationEmail({ user, url }) {
      const result = await sendEmail({
        template: "verify-email",
        to: user.email,
        variables: {
          verificationUrl: url,
          userEmail: user.email,
          userName: user.name,
          appName: "Black Coffee",
        },
      });

      if (!result.success) {
        console.error("Verification email failed:", result.error);
      }
    },
  },

  user: {
    additionalFields: {
      phone: {
        type: "string",
        input: true,
      },
    },
  },

  database: mongodbAdapter(db, {
    client,
  }),
});
