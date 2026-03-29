const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // use Gmail app password
  },
});

exports.sendMail = async (to, subject, text) => {
  await transporter.sendMail({
    from: "AI Manager",
    to,
    subject,
    text,
  });
};
