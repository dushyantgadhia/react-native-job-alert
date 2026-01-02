import dotenv from "dotenv";

dotenv.config();

export const config = {
  openaiKey: process.env.OPENAI_KEY,
  email: process.env.EMAIL,
  emailAppPassword: process.env.EMAIL_APP_PASSWORD
};

if (!config.openaiKey || !config.email || !config.emailAppPassword) {
  console.error("Missing required environment variables. Please check your .env file.");
  console.error("Required: OPENAI_KEY, EMAIL, EMAIL_APP_PASSWORD");
  process.exit(1);
}
