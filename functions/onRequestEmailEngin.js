/** @format */
"use strict";

const nodemailer = require("nodemailer");
const smtpTransport = require("nodemailer-smtp-transport");

console.log("loading email server ... ");

/**
 * Retrieves email credential details from the Firebase Realtime Database.
 *
 * @async
 * @function getEmailDetails
 * @param {object} db - Firebase database reference.
 * @param {string} cred - Credential identifier.
 * @return {Promise<Object|null>} A promise that resolves to the email credential details if found, otherwise null.
 */
async function getEmailDetails(db, cred) {
  const ref = db.ref(`/erp/email/cred/${cred}`);
  const snapshot = await ref.once("value");
  return snapshot.val();
}

/**
 * Sends an email using Nodemailer.
 * @param {object} transporter - Nodemailer transport instance.
 * @param {string} email - Recipient email address.
 * @param {string} sender - Sender email address.
 * @param {string} title - Email subject.
 * @param {string} body - Email body.
 * @return {Promise} Resolves with success or error message.
 */
async function sendEmail(transporter, email, sender, title, body) {
  const mailOptions = {
    from: sender,
    to: email,
    subject: title,
    html: body,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.response);
    return { statusCode: 200, body: "Email sent successfully" };
  } catch (error) {
    console.error("Error sending email:", error);
    return { statusCode: 500, body: "Failed to send email" };
  }
}

exports.handler = async (req, res, db) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "POST") // Fixed this line (previously incorrect syntax)
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  const cred = req.query.cred;
  const joEmailer = JSON.parse(req.body);

  try {
    const emailDetails = await getEmailDetails(db, cred);
    if (!emailDetails) {
      console.error("Email configuration not found.");
      return { statusCode: 500, body: "Email configuration missing" };
    }

    const transporter = nodemailer.createTransport(smtpTransport(emailDetails));

    // Send email to the recipient
    return await sendEmail(
      transporter,
      joEmailer["to"],
      joEmailer["from"],
      joEmailer["sub"],
      joEmailer["body"]
    );
  } catch (error) {
    console.error("Unhandled error:", error);
    return { statusCode: 500, body: "Internal server error" };
  }
};
