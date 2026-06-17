/**
 * Mock Email Service for sending verification and registration notifications.
 */
const sendEmail = async ({ to, subject, html }) => {
  console.log(`========================================`);
  console.log(`[EMAIL SENT] Mock Email Notification`);
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Body Snippet: ${html.substring(0, 150)}...`);
  console.log(`========================================`);
  return { success: true, messageId: `mock-msg-${Date.now()}` };
};

const sendWelcomeEmail = async (user) => {
  return sendEmail({
    to: user.email,
    subject: 'Welcome to Botleague - India\'s Ultimate Robotics Arena!',
    html: `<h1>Welcome ${user.name}!</h1><p>Your account has been registered successfully. Log in to register for events, leagues, and track your ranking.</p>`,
  });
};

const sendCompetitionRegistrationEmail = async (user, competition, teamName) => {
  return sendEmail({
    to: user.email,
    subject: `Registration Confirmed: ${competition.name}`,
    html: `<h1>Registration Confirmed!</h1><p>Hi ${user.name}, you have registered team <strong>${teamName}</strong> for <strong>${competition.name}</strong> (${competition.category}). Get ready to compete!</p>`,
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendCompetitionRegistrationEmail,
};
