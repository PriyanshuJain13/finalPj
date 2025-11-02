const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: to,
      subject: subject,
      html: html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: error.message };
  }
};

const sendRegistrationEmail = async (userEmail, userName) => {
  const subject = 'Welcome to Arthub!';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #FFF8F0;
          color: #5C4033;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #FFEFD5;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          color: #8B4513;
          margin-bottom: 20px;
        }
        .logo {
          font-size: 2.5rem;
          font-weight: bold;
          color: #D2691E;
        }
        .content {
          line-height: 1.6;
          margin: 20px 0;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background-color: #D2691E;
          color: #FFF8F0;
          text-decoration: none;
          border-radius: 5px;
          margin: 20px 0;
          font-weight: bold;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          color: #A0522D;
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Arthub</div>
          <h1>Welcome to Arthub!</h1>
        </div>
        <div class="content">
          <p>Dear ${userName},</p>
          <p>Thank you for registering with Arthub, your premier destination for discovering and purchasing original artwork.</p>
          <p>Your account has been successfully created. You can now:</p>
          <ul>
            <li>Browse amazing artwork from talented artists</li>
            <li>Connect with the art community</li>
            <li>Purchase unique pieces for your collection</li>
          </ul>
          <p style="text-align: center;">
            <a href="http://localhost:3001/login" class="button">Login to Your Account</a>
          </p>
        </div>
        <div class="footer">
          <p>© 2025 Arthub. All rights reserved.</p>
          <p>This is an automated message, please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(userEmail, subject, html);
};

const sendArtistProfileCreatedEmail = async (artistEmail, artistName) => {
  const subject = 'Welcome to Arthub - Artist Profile Created!';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #FFF8F0;
          color: #5C4033;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #FFEFD5;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          color: #8B4513;
          margin-bottom: 20px;
        }
        .logo {
          font-size: 2.5rem;
          font-weight: bold;
          color: #D2691E;
        }
        .content {
          line-height: 1.6;
          margin: 20px 0;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background-color: #D2691E;
          color: #FFF8F0;
          text-decoration: none;
          border-radius: 5px;
          margin: 20px 0;
          font-weight: bold;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          color: #A0522D;
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🎨 Arthub</div>
          <h1>Artist Profile Created!</h1>
        </div>
        <div class="content">
          <p>Dear ${artistName},</p>
          <p>Congratulations! Your artist profile has been successfully created on Arthub.</p>
          <p>As an artist, you can now:</p>
          <ul>
            <li>Upload and showcase your artwork</li>
            <li>Manage your inventory and sales</li>
            <li>Connect with art buyers and fellow artists</li>
            <li>Track your artwork performance</li>
          </ul>
          <p style="text-align: center;">
            <a href="http://localhost:3001/upload-artwork" class="button">Upload Your First Artwork</a>
          </p>
        </div>
        <div class="footer">
          <p>© 2025 Arthub. All rights reserved.</p>
          <p>Happy creating!</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(artistEmail, subject, html);
};

const sendPurchaseConfirmationEmail = async (buyerEmail, buyerName, artworkTitle, price, trackingInfo) => {
  const subject = 'Purchase Confirmation - Arthub';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #FFF8F0;
          color: #5C4033;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #FFEFD5;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          color: #8B4513;
          margin-bottom: 20px;
        }
        .logo {
          font-size: 2.5rem;
          font-weight: bold;
          color: #D2691E;
        }
        .content {
          line-height: 1.6;
          margin: 20px 0;
        }
        .order-details {
          background-color: #FFF8F0;
          padding: 20px;
          border-radius: 5px;
          margin: 20px 0;
        }
        .order-details h3 {
          color: #8B4513;
          margin-top: 0;
        }
        .order-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #D2B48C;
        }
        .total {
          font-size: 1.2rem;
          font-weight: bold;
          color: #D2691E;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          color: #A0522D;
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Arthub</div>
          <h1>Purchase Confirmed!</h1>
        </div>
        <div class="content">
          <p>Dear ${buyerName},</p>
          <p>Thank you for your purchase! Your order has been confirmed.</p>
          
          <div class="order-details">
            <h3>Order Details</h3>
            <div class="order-item">
              <span>Artwork:</span>
              <span><strong>${artworkTitle}</strong></span>
            </div>
            <div class="order-item">
              <span>Price:</span>
              <span class="total">$${price}</span>
            </div>
          </div>

          <p><strong>Tracking Information:</strong></p>
          <p>${trackingInfo}</p>

          <p>Your artwork will be carefully packaged and shipped to the address you provided. You will receive another email with tracking details once your order has been shipped.</p>
        </div>
        <div class="footer">
          <p>© 2025 Arthub. All rights reserved.</p>
          <p>Questions? Contact us at support@arthub.com</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(buyerEmail, subject, html);
};

const sendArtworkSoldNotification = async (artistEmail, artistName, artworkTitle, price, buyerName) => {
  const subject = 'Your Artwork Has Been Sold! - Arthub';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #FFF8F0;
          color: #5C4033;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #FFEFD5;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          color: #8B4513;
          margin-bottom: 20px;
        }
        .logo {
          font-size: 2.5rem;
          font-weight: bold;
          color: #D2691E;
        }
        .celebration {
          font-size: 3rem;
          text-align: center;
          margin: 20px 0;
        }
        .content {
          line-height: 1.6;
          margin: 20px 0;
        }
        .sale-details {
          background-color: #FFF8F0;
          padding: 20px;
          border-radius: 5px;
          margin: 20px 0;
        }
        .sale-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #D2B48C;
        }
        .amount {
          font-size: 1.5rem;
          font-weight: bold;
          color: #D2691E;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          color: #A0522D;
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="celebration">🎉</div>
        <div class="header">
          <div class="logo">Arthub</div>
          <h1>Congratulations! Your Artwork Sold!</h1>
        </div>
        <div class="content">
          <p>Dear ${artistName},</p>
          <p>Great news! Your artwork has been purchased.</p>
          
          <div class="sale-details">
            <div class="sale-item">
              <span>Artwork:</span>
              <span><strong>${artworkTitle}</strong></span>
            </div>
            <div class="sale-item">
              <span>Sold to:</span>
              <span>${buyerName}</span>
            </div>
            <div class="sale-item">
              <span>Sale Amount:</span>
              <span class="amount">$${price}</span>
            </div>
          </div>

          <p>Your payment will be processed and transferred to your account within 3-5 business days.</p>
          <p>Please prepare the artwork for shipping. We'll send you shipping details and buyer's address shortly.</p>
        </div>
        <div class="footer">
          <p>© 2025 Arthub. All rights reserved.</p>
          <p>Keep creating amazing art!</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(artistEmail, subject, html);
};

module.exports = {
  sendEmail,
  sendRegistrationEmail,
  sendArtistProfileCreatedEmail,
  sendPurchaseConfirmationEmail,
  sendArtworkSoldNotification
};