import IUserService from '../../../Application.Services/User/IUserService';
import { Request, Response } from 'express';
import INodeMailerWrapper from '../../../Helpers/NodeMailer/INodeMailerWrapper';
let config = require('config');

export async function handleSendEmailRequest() {
}