
import { dash } from "@better-auth/infra";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

const client = new MongoClient(uri);
const db = client.db("black-coffee-store");

export const auth = betterAuth({
  plugins: [
  dash({
    apiKey: process.env.BETTER_AUTH_API_KEY,
  }),
],

  emailAndPassword: {
    enabled: true,
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      // Email provider integration will go here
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
