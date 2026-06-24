import type SMTPTransport from 'nodemailer/lib/smtp-transport';

export const getMailOptions = () =>
  ({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT as unknown as number | undefined,
    secure: process.env.MAIL_SECURE as unknown as boolean | undefined,
    auth: {
      user: process.env.MAIL_AUTH_USER ?? '',
      pass: process.env.MAIL_AUTH_PASS ?? ''
    },
    tls: {
      rejectUnauthorized: process.env.MAIL_TLS_REJECTUNAUTHORIZED as unknown as
        | boolean
        | undefined
    }
  } satisfies SMTPTransport.Options);
