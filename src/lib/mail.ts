
import nodemailer from 'nodemailer'

type ContactEmail = {
  name: string
  email: string
  subject: string
  message: string
}

export async function sendContactEmail(data: ContactEmail) {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const recipient = process.env.CONTACT_EMAIL

  if (!user || !pass || !recipient) {
    throw new Error('SMTP configuration is missing')
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,

    auth: {
      user,
      pass,
    },

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  })

  await transporter.sendMail({
    from: `"Muzamil Portfolio" <${user}>`,
    to: recipient,
    replyTo: data.email,

    subject: `New Portfolio Message: ${data.subject || 'General Inquiry'}`,

    text: `
NEW PORTFOLIO MESSAGE

You have received a new message through your portfolio.

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject || 'General Inquiry'}

MESSAGE
----------------------------------------

${data.message}

----------------------------------------

This message has also been saved in your Supabase database.

You can reply directly to the sender using the Reply button.

Muzamil Arshid
Portfolio Communication System
    `.trim(),
  })
}
