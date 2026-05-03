const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // or configured via env
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendReportEmail = async (patientEmail, patientName, doctorName, pdfBuffer, predictionResult, diseaseType, riskLevel) => {
  const riskColor = riskLevel === 'High' ? '#ef4444' : riskLevel === 'Medium' ? '#f59e0b' : '#10b981';
  
  const htmlTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden; }
        .header { background-color: #1e3a8a; color: white; padding: 24px; text-align: center; }
        .content { padding: 32px; background-color: #ffffff; }
        .greeting { font-size: 18px; font-weight: 600; margin-bottom: 20px; }
        .summary-box { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 24px; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-weight: 600; font-size: 14px; color: ${riskColor}; border: 1px solid ${riskColor}; }
        .footer { background-color: #f1f5f9; padding: 20px; text-align: center; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0; font-size: 24px;">MediScan Pro</h1>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Clinical Prediction Report</p>
        </div>
        <div class="content">
          <div class="greeting">Dear ${patientName},</div>
          <p>Your recent clinical screening for <strong>${diseaseType}</strong> has been completed. The results have been analyzed by our AI system and reviewed by ${doctorName}.</p>
          
          <div class="summary-box">
            <h3 style="margin-top: 0;">Screening Summary</h3>
            <p style="margin-bottom: 8px;"><strong>Condition:</strong> ${diseaseType}</p>
            <p style="margin-bottom: 8px;"><strong>Risk Level:</strong> <span class="badge">${riskLevel}</span></p>
            <p style="margin-bottom: 0;"><strong>Confidence Score:</strong> ${predictionResult}%</p>
          </div>
          
          <h3 style="color: #1e3a8a;">AI Insights</h3>
          <p style="background-color: #f0fdf4; padding: 16px; border-left: 4px solid #10b981; border-radius: 0 4px 4px 0;">This analysis is based on your recent health metrics. Please review the attached detailed report for a complete breakdown of the contributing factors.</p>
          
          <p style="margin-top: 24px; font-weight: 500;"><strong>📄 Full report attached as PDF</strong></p>
        </div>
        <div class="footer">
          <p style="margin: 0;">This is an automated report from MediScan Pro.</p>
          <p style="margin: 5px 0 0 0;">Please consult your doctor (${doctorName}) for official medical advice.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: process.env.EMAIL_FROM || 'MediScan Pro <noreply@mediscanpro.com>',
    to: patientEmail,
    subject: `MediScan Pro - ${diseaseType} Screening Report`,
    html: htmlTemplate,
    attachments: [
      {
        filename: `MediScan_Report_${diseaseType.replace(/\s+/g, '_')}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf'
      }
    ]
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendReportEmail };
