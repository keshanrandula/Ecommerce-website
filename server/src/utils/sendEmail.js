import nodemailer from 'nodemailer';

/**
 * Send transactional email via SMTP using Nodemailer.
 * Gracefully logs emails to the console in development when SMTP credentials are omitted.
 *
 * @param {Object} options - { to, subject, text, html }
 */
const sendEmail = async ({ to, subject, text, html }) => {
  const isSmtpConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );

  if (!isSmtpConfigured) {
    console.log(`[Email Dev Preview] To: ${to} | Subject: ${subject}`);
    if (text) console.log(`[Email Body]: ${text}`);
    return { preview: true, accepted: [to] };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const info = await transporter.sendMail({
    from: `"${process.env.FROM_NAME || 'LankaCraft Guild'}" <${
      process.env.FROM_EMAIL || 'noreply@lankacraft.lk'
    }>`,
    to,
    subject,
    text,
    html,
  });

  return info;
};

export default sendEmail;
