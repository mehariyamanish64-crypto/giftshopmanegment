const sendEmail = async (to, subject, text) => {
  console.log("Email Sent to:", to);
  console.log("Subject:", subject);
  console.log("Message:", text);
};

module.exports = sendEmail;