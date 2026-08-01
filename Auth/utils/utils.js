const generateOTP = async () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

const getOtpHTML = async (otp) => {
    return  `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <title>Your OTP Code</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f6f8; padding: 40px 16px;">
            <tr>
                <td align="center">
                    <!-- Card Container -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 480px; width: 100%; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);">
                        <!-- Header -->
                        <tr>
                            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 32px 24px; text-align: center;">
                                <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">Verify Your Email</h1>
                            </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                            <td style="padding: 36px 32px;">
                                <p style="margin: 0 0 12px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                                    Hi there,
                                </p>
                                <p style="margin: 0 0 24px 0; color: #555555; font-size: 15px; line-height: 1.6;">
                                    Use the following One-Time Password (OTP) to complete your verification. This code is valid for a limited time only.
                                </p>

                                <!-- OTP Code -->
                                <div style="background-color: #f0f4ff; border: 1px dashed #667eea; border-radius: 10px; padding: 20px; text-align: center; margin-bottom: 24px;">
                                    <span style="font-size: 38px; font-weight: 800; letter-spacing: 10px; color: #667eea; font-family: 'Courier New', Courier, monospace;">${otp}</span>
                                </div>

                                <p style="margin: 0 0 24px 0; color: #777777; font-size: 13px; line-height: 1.6; text-align: center;">
                                    If you did not request this code, you can safely ignore this email. Please do not share this OTP with anyone.
                                </p>

                                <!-- Footer Divider -->
                                <hr style="border: none; border-top: 1px solid #eeeeee; margin: 0 0 16px 0;" />
                                <p style="margin: 0; color: #999999; font-size: 12px; text-align: center; line-height: 1.5;">
                                    &copy; 2024 Your Company Name. All rights reserved.<br />
                                    This is an automated message, please do not reply.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
}

module.exports = {generateOTP, getOtpHTML} ;
