import "reflect-metadata";
import * as chai from "chai";
import NodeMailerWrapper from '../../Helpers/NodeMailer/NodeMailerWrapper';
import * as nodemailer from 'nodemailer';
import * as sinon from 'sinon';
import MailOptions from '../../Domain/Dtos/MailOptionsDTO';

let expect = chai.expect;

let transporter = nodemailer.createTransport({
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

describe('Node Mailer Factory', () => {
    it('should instantiate node mailer properly', () => {
        let nodeMailer = new NodeMailerWrapper();
        expect(nodeMailer).to.be.a('object');
        expect(nodeMailer.getTransporter).to.be.a('function');
        expect(nodeMailer.getTransporter().options).to.deep.equal(transporter.options);
    })
    it('should send a mail properly by calling node mailer\'s sendEmail function', () => {
        let nodeMailer = new NodeMailerWrapper();
        let transporter = nodeMailer.getTransporter();
        let sendEmailStub = sinon.stub(transporter, 'sendMail');
        expect(nodeMailer.sendEmail).to.be.a('function');
        let mailOptions: MailOptions = {
            from: '"KomicGR 👻" <info@komic.gr>', // sender address
            to: 'kornelakism@gmail.com', // list of receivers
            subject: 'Hello ✔', // Subject line
            text: 'Hello world?', // plain text body
            html: '<b>Hello world?</b>' // html body
        };
        nodeMailer.sendEmail(mailOptions);
        expect(sendEmailStub.called).to.be.true;
        sendEmailStub.calledWith(mailOptions);
    })
});