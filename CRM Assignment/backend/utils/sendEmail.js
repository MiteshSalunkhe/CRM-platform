const nodemailer = require("nodemailer");
const env = require("../config/env");
const ApiError = require("./ApiError");

// Send one plain-text email using settings from the .env file.
const sendEmail = async (options) => {
  if (!env.email.user || !env.email.pass) {
    throw new ApiError(503, "Email service is not configured");
  }

  // Use a custom SMTP host when provided; otherwise use Gmail.
  const transporter = nodemailer.createTransport({
    ...(env.email.host ? { host: env.email.host } : { service: "gmail" }),
    port: env.email.port,
    secure: env.email.secure,
    auth: {
      user: env.email.user,
      pass: env.email.pass,
    },
  });

  await transporter.sendMail({
    from: env.email.from,
    to: options.to,
    subject: options.subject,
    text: options.message,
  });
};

module.exports = sendEmail;
