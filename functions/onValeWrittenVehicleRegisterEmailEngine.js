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

exports.handler = async (change) => {
  console.log(JSON.stringify(change));
  const { tenant } = change.params; // Extract path parameters
  const joEmailer = change.data.after ? change.data.after.val() : {}; // Get the new data
  joEmailer["tenant"] = formatToUppercase(tenant);
  const cred = "amposys";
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
      joEmailer["email_id"],
      '"Amposys Innovation" <info@amposys.com>',
      "Confirmation of Your Registration",
      emailBodys(htmlTemplate, joEmailer)
    );
  } catch (error) {
    console.error("Unhandled error:", error);
    return { statusCode: 500, body: "Internal server error" };
  }
};

/**
 * Replaces placeholders in an HTML string with corresponding values from a data object.
 *
 * @param {string} html - The HTML template containing placeholders in the format `{{key}}`.
 * @param {Object} data - An object containing key-value pairs to replace in the template.
 * @return {string} - The processed HTML string with placeholders replaced by actual values.
 */
function emailBodys(html, data) {
  return html.replace(/\{\{(.*?)\}\}/g, (match, key) => {
    return data[key.trim()] || "";
  });
}

const htmlTemplate = `<html> <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #fff, #acb6e5);
            margin: 0;
            padding: 0;
            /* text-align: center; */
        }

        .email-container {
            background-color: #ffffff;
            width: 90%;
            max-width: 600px;
            margin: 20px auto;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
        }

        h2 {
            color: #333;
            font-size: 24px;
        }

        p {
            color: #555;
            font-size: 16px;
            line-height: 1.5;
        }

        .highlight {
            font-weight: bold;
            color: #007BFF;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }

        table,
        th,
        td {
            border: 1px solid #ddd;
        }

        th,
        td {
            padding: 10px;
            text-align: left;
        }

        th {
            background-color: #007BFF;
            color: white;
        }

        .number-plate {
            width: 350px;
            height: 80px;
            background-color: #f8f8f8;
            border: 8px solid black;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 30px;
            font-weight: bold;
            font-family: 'Arial Black', sans-serif;
            color: #222;
            text-transform: uppercase;
            box-shadow: 3px 3px 15px rgba(0, 0, 0, 0.6);
            position: relative;
            letter-spacing: 4px;
            background: linear-gradient(to bottom, #fff 0%, #ddd 100%);
            margin: 20px auto;
        }

        .number-plate::before {
            content: 'IND';
            position: absolute;
            left: 15px;
            font-size: 18px;
            font-weight: bold;
            color: blue;
        }

        .btn {
            display: inline-block;
            padding: 15px 25px;
            font-size: 18px;
            font-weight: bold;
            color: #ffffff;
            background-color: #007BFF;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
            transition: background-color 0.3s ease;
        }

        .btn:hover {
            background-color: #0056b3;
        }
    </style>
</head>

<body>
    <div class="email-container">
        <h2>Welcome, <span class="highlight">{{name}}</span>!</h2>
        <p>Thank you for registering your vehicle with {{tenant}} database. We’re excited to have you on board.</p>
        <p>At our service, we strive to provide a seamless experience for vehicle owners by ensuring smooth parking
            management and hassle-free access to our facilities.</p>

        <table>
            <tr>
                <th>Registration Detail</th>
                <th>Value</th>
            </tr>
            <tr>
                <td>Email</td>
                <td>{{email_id}}</td>
            </tr>
            <tr>
                <td>Contact Number</td>
                <td>{{contact_number}}</td>
            </tr>
            <tr>
                <td>Flat Number</td>
                <td>{{flat_number}}</td>
            </tr>
            <tr>
                <td>Parking Slot</td>
                <td>{{parking_slot}}</td>
            </tr>
            <tr>
                <td>Vehicle Type</td>
                <td>{{vehicle_type}}</td>
            </tr>
        </table>

        <div style="display: flex;justify-content: center; align-items: center;" class="number-plate">{{vehicle_number}}</div>
        <p>Your registration is now complete! Your RFID tag will be automatically mapped to your vehicle, ensuring
            authentication each time you approach the entrance or exit. Don't forget to explore our application to learn
            how you can authenticate your guests using their vehicle's license plate number. Enjoy our innovation.</p>

        <p>Best Regards,</p>
        <p><strong>The {{tenant}} Parking Management Team</strong></p>
    </div>
</body>
</html>`;

/**
 * Converts a snake_case string to uppercase with spaces.
 *
 * @param {string} str - The input string in snake_case.
 * @return {string} - The formatted string in uppercase with spaces.
 */
function formatToUppercase(str) {
  return str.replace(/_/g, " ").toUpperCase();
}
