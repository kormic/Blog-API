import { injectable } from 'inversify';

import * as nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import INodeMailerWrapper, {
  INodeMailerWrapperTransporter
} from './INodeMailerWrapper';
import MailOptions from '@dtos/MailOptionsDTO';

@injectable()
class NodeMailerWrapper implements INodeMailerWrapper {
  private transporter: INodeMailerWrapperTransporter;

  constructor(private transportOptions: SMTPTransport.Options) {
    this.transporter = nodemailer.createTransport(this.transportOptions);
  }

  getTransporter(): INodeMailerWrapperTransporter {
    return this.transporter;
  }

  sendEmail(mailOptions: MailOptions): void {
    this.transporter.sendMail(mailOptions, (error) => {
      if (error) {
        console.log(error);
      }
      console.log('Message sent: %s', mailOptions.to);
    });
  }
}

export default NodeMailerWrapper;
