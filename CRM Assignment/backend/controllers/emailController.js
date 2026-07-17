const sendEmail = require("../utils/sendEmail");

const sendCustomerEmail = async (req, res) => {
  const { to, subject, message } = req.body;

  // The email utility contains the Nodemailer configuration.
  await sendEmail({ to, subject, message });

  res.json({
    success: true,
    message: "Email sent successfully",
    data: { to },
  });
};

module.exports = { sendCustomerEmail };
