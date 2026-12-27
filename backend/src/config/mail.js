import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

export async function verifyMailer() {
  if (!process.env.EMAIL || !process.env.PASSWORD) {
    console.warn("SMTP credentials (EMAIL/PASSWORD) are not configured; email notifications are disabled.");
    return;
  }
  try {
    await transporter.verify();
    console.log("SMTP server is ready to send emails.");
  } catch (error) {
    console.error("SMTP verification failed:", error.message);
  }
}

export { transporter };
