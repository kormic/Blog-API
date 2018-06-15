import MailOptions from "../models/dto/MailOptionsDTO";

interface INodeMailerWrapper {
    getTransporter(): any;
    sendEmail(mailOptions: MailOptions);
}

export default INodeMailerWrapper