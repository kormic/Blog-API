import * as nodemailer from 'nodemailer';
import INodeMailerWrapper from '../interfaces/INodeMailerWrapper';
import MailOptions from '../Domain/Dtos/MailOptionsDTO';

class NodeMailerWrapper implements INodeMailerWrapper {

    private transporter = nodemailer.createTransport({
        host: 'mail.komic.gr',
        port: 465,
        secure: true,
        auth: {
            user: "info@komic.gr",
            pass: "komic@mail1!"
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
            console.log('Message sent: %s', mailOptions.to);
        });
    }

    static  attachNodeMailerWrapper(req, res) {
        let nodeMailerWrapper = new NodeMailerWrapper()
        req.nodeMailerWrapper = nodeMailerWrapper;
    }
}

export default NodeMailerWrapper;