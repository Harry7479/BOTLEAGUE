const nodemailer = require('nodemailer');

let transporter;

const getTransporter = async () => {
  if (transporter) return transporter;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT == 465, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    console.log('Nodemailer SMTP Transporter configured.');
  } else {
    // Generate test SMTP service account from ethereal.email for mock environment
    try {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log('Nodemailer Ethereal Test Transporter configured.');
    } catch (err) {
      console.error('Failed to create Nodemailer test account. Falling back to console logger.', err.message);
      // Fallback transporter that just logs to console
      transporter = {
        sendMail: async (options) => {
          console.log(`[CONSOLE EMAIL FALLBACK] To: ${options.to}, Subject: ${options.subject}`);
          return { messageId: `mock-id-${Date.now()}` };
        }
      };
    }
  }
  return transporter;
};

const sendEmail = async ({ to, subject, html }) => {
  try {
    const activeTransporter = await getTransporter();
    const info = await activeTransporter.sendMail({
      from: process.env.SMTP_FROM || '"Botleague India" <noreply@botleague.in>',
      to,
      subject,
      html,
    });

    console.log(`========================================`);
    console.log(`[EMAIL SENT] To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`MessageID: ${info.messageId}`);
    
    // Log preview link if sent to Ethereal
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`Ethereal Preview URL: ${previewUrl}`);
    }
    console.log(`========================================`);
    
    return { success: true, messageId: info.messageId, previewUrl };
  } catch (error) {
    console.error('Error sending email via Nodemailer:', error.message);
    return { success: false, error: error.message };
  }
};

const sendWelcomeEmail = async (user) => {
  return sendEmail({
    to: user.email,
    subject: 'Welcome to Botleague - India\'s Ultimate Robotics Arena!',
    html: `
      <div style="background-color: #000; color: #fff; padding: 40px; font-family: sans-serif; border: 1px solid #FF3B30; border-radius: 8px;">
        <h1 style="color: #FF3B30; text-transform: uppercase; letter-spacing: 2px;">Welcome to Botleague!</h1>
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>Your combat pilot account has been registered successfully. You can now register your crew for upcoming events and track your ranks on the leaderboard.</p>
        <p>Get ready to release the machines!</p>
        <br />
        <p style="color: #666; font-size: 11px;">Botleague India - Automated Transmission</p>
      </div>
    `,
  });
};

const sendCompetitionRegistrationEmail = async (user, competition, teamName) => {
  return sendEmail({
    to: user.email,
    subject: `Registration Confirmed: ${competition.name}`,
    html: `
      <div style="background-color: #000; color: #fff; padding: 40px; font-family: sans-serif; border: 1px solid #FF3B30; border-radius: 8px;">
        <h1 style="color: #FF3B30; text-transform: uppercase; letter-spacing: 2px;">Crew Confirmed!</h1>
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>Your team <strong>${teamName}</strong> has been successfully registered for <strong>${competition.name}</strong> (${competition.category}).</p>
        <p><strong>Location:</strong> ${competition.location}</p>
        <p><strong>Event Date:</strong> ${new Date(competition.date).toLocaleDateString()}</p>
        <p>Please check your dashboard for scheduling updates.</p>
        <br />
        <p style="color: #666; font-size: 11px;">Botleague India - Automated Transmission</p>
      </div>
    `,
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendCompetitionRegistrationEmail,
};
