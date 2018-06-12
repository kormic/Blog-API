import * as nodemailer from 'nodemailer';
import MailOptions from '../models/dto/MailOptionsDTO';

class NodeMailerWrapper {

    private transporter = nodemailer.createTransport({
        host: 'mail.komic.gr',
        port: 465,
        secure: true, // true for 465, false for other ports
        auth: {
            user: "info@komic.gr", // generated ethereal user
            pass: "komic@mail1!" // generated ethereal password
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    getTransporter(): any {
        return this.transporter;
    }

    sendEmail(mailOptions: MailOptions) {
        this.transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(error);
            }
            console.log('Message sent: %s', info.messageId);
        });
    }
}

export default NodeMailerWrapper;