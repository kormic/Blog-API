import type { Transporter } from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import MailOptions from '@dtos/MailOptionsDTO';

export type INodeMailerWrapperTransporter = Transporter<
  SMTPTransport.SentMessageInfo,
  SMTPTransport.Options
>;

interface INodeMailerWrapper {
  getTransporter(): INodeMailerWrapperTransporter;
  sendEmail(mailOptions: MailOptions): void;
}

export default INodeMailerWrapper;
