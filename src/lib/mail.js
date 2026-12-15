import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendContactNotification({ name, email, subject, message }) {
  try {
    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      replyTo: email,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `[Portfolio Inquiry] ${subject || "New Message"} - from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
          <div style="border-bottom: 2px solid #7c3aed; padding-bottom: 12px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin: 0; font-size: 20px;">New Message from Portfolio Website</h2>
            <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Received through birendrasinghdhami07.com.np contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; width: 120px;"><strong>Sender Name:</strong></td>
              <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Sender Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #7c3aed; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Subject:</strong></td>
              <td style="padding: 8px 0; color: #0f172a;">${subject || "General Inquiry"}</td>
            </tr>
          </table>

          <div style="background-color: #f8fafc; padding: 16px; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
            <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: bold; text-transform: uppercase; color: #94a3b8;">Message Content</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 16px;">
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || "Portfolio Contact")}" style="display: inline-block; padding: 10px 20px; background-color: #7c3aed; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 13px; border-radius: 8px;">
              Reply Directly to ${name}
            </a>
          </div>

          <p style="font-size: 11px; color: #94a3b8; text-align: center; margin-top: 24px;">
            Sent automatically by Birendra Singh Dhami Portfolio Notification Engine
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Contact Email sent successfully via SMTP:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error("Nodemailer SMTP Send Error:", err);
    return { success: false, error: err.message };
  }
}
