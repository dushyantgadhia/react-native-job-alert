import nodemailer from "nodemailer";

export async function sendEmail(jobs) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_APP_PASSWORD
    }
  });

  const html = jobs.map(job => `
    <div style="margin-bottom:16px">
      <b>${job.title}</b><br/>
      Company: ${job.company}<br/>
      Location: ${job.location}<br/>
      <a href="${job.link}">Apply</a>
    </div>
  `).join("");

  try {
    await transporter.verify();
  } catch (err) {
    console.error("Email transporter verification failed:", err);
    return false;
  }

  try {
    const info = await transporter.sendMail({
      from: `"React Native Job Agent" <${process.env.EMAIL}>`,
      to: process.env.EMAIL,
      subject: "🚀 Senior React Native Jobs (AI Filtered)",
      html
    });

    console.log("Email sent:", info.messageId ?? info.response);
    return true;
  } catch (err) {
    console.error("Failed to send email:", err);
    return false;
  }
}
